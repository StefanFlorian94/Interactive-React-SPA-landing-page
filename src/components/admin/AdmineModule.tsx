import { useState } from "react";
import { motion } from "framer-motion";
import Skeleton from "../skeleton/Skeleton";
import LastBook from "../homepage/components/LastBook";
import { supabase } from "./SupabaseClient";

interface BookData {
  coverUrl?: string;
  coverFile?: File;
  title: string;
  subtitle: string;
  description: string;
  rating: number;
  reviewsCount: number;
  cta: { label: string };
  badge: { text: string };
}

export default function AdminModule() {
  const [form, setForm] = useState<BookData>({
    title: "",
    subtitle: "",
    description: "",
    rating: 0,
    reviewsCount: 0,
    cta: { label: "Buy Now" },
    badge: { text: "NEW RELEASE" },
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastBook, setLastBook] = useState<BookData | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm((prev) => ({ ...prev, coverFile: e.target.files![0] }));
    }
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    try {
      setLoading(true);
      let coverUrl = "";

      // Upload immagine
      if (form.coverFile) {
        const fileName = `cover-${Date.now()}-${form.coverFile.name}`;
        const { data, error } = await supabase.storage
          .from("books-covers")
          .upload(fileName, form.coverFile);

        if (error) throw error;

        coverUrl = supabase.storage
          .from("books-covers")
          .getPublicUrl(data.path).publicUrl;
      }

      // Inserimento dati
      const { data: inserted, error: insertError } = await supabase
        .from("books")
        .insert([
          {
            title: form.title,
            subtitle: form.subtitle,
            description: form.description,
            cover_url: coverUrl,
            rating: form.rating,
            reviews_count: form.reviewsCount,
            cta_label: form.cta.label,
            badge_text: form.badge.text,
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      setLastBook({ ...form, coverUrl });
      setForm({
        title: "",
        subtitle: "",
        description: "",
        rating: 0,
        reviewsCount: 0,
        cta: { label: "Buy Now" },
        badge: { text: "NEW RELEASE" },
      });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Errore durante il salvataggio");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row gap-8"
      >
        {/* FORM */}
        <div className="flex-1 flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-2">Create Book Post</h2>

          {errorMsg && <p className="text-red-500">{errorMsg}</p>}

          <label className="flex flex-col">
            Title
            <input
              type="text"
              name="title"
              placeholder="Enter book title"
              className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-400"
              value={form.title}
              onChange={handleChange}
            />
          </label>

          <label className="flex flex-col">
            Subtitle
            <input
              type="text"
              name="subtitle"
              placeholder="Enter subtitle"
              className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-400"
              value={form.subtitle}
              onChange={handleChange}
            />
          </label>

          <label className="flex flex-col">
            Description
            <textarea
              name="description"
              placeholder="Enter description"
              className="border rounded p-2 w-full resize-none h-24 focus:ring-2 focus:ring-blue-400"
              value={form.description}
              onChange={handleChange}
            />
          </label>

          <label className="flex flex-col">
            Reviews Count
            <input
              type="number"
              name="reviewsCount"
              placeholder="Number of reviews"
              className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-400"
              value={form.reviewsCount}
              onChange={handleChange}
            />
          </label>

          <label className="flex flex-col">
            Rating
            <input
              type="number"
              name="rating"
              placeholder="Rating 0-5"
              className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-400"
              value={form.rating}
              onChange={handleChange}
            />
          </label>

          <label className="flex flex-col">
            Cover Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-1"
            />
            {form.coverFile && (
              <img
                src={URL.createObjectURL(form.coverFile)}
                alt="Preview"
                className="mt-2 w-32 h-auto rounded shadow"
              />
            )}
          </label>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-500 text-white p-3 rounded mt-2 hover:bg-blue-600 transition"
          >
            {loading ? "Saving..." : "Save Book"}
          </button>
        </div>

        {/* PREVIEW */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">Preview</h2>
          {loading ? (
            <Skeleton width="w-full" height="h-96" rounded />
          ) : lastBook ? (
            <LastBook book={lastBook} />
          ) : (
            <p className="text-gray-400">No book created yet</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
