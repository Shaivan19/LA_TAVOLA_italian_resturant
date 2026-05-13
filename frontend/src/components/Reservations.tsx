import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Scene3D from "@/components/Scene3D";
import { ambianceStrip } from "@/data/photos";

function GoldDust({ count = 200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.06 + Math.random() * 0.18;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > 7) {
        arr[i * 3 + 1] = -7;
        arr[i * 3] = (Math.random() - 0.5) * 24;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial color="#C9953C" size={0.045} transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

export default function Reservations() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "19:00",
    party: "2",
    notes: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date) {
      toast.error("Please complete name, email, and date.");
      return;
    }
    toast.success(`Grazie, ${form.name.split(" ")[0]}!`, {
      description: `Table for ${form.party} on ${form.date} at ${form.time}. We'll be in touch.`,
    });
    setForm({ name: "", email: "", date: "", time: "19:00", party: "2", notes: "" });
  };

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <section
      id="reservations"
      data-testid="reservations-section"
      className="relative w-full overflow-hidden"
      style={{ background: "#1C1208" }}
    >
      <div className="absolute inset-0 z-0">
        <Scene3D
          camera={{ position: [0, 0, 6], fov: 50 }}
          frameloop="always"
          fallbackColor="#1C1208"
        >
          <ambientLight intensity={0.2} />
          <GoldDust count={200} />
        </Scene3D>
      </div>

      <div className="relative z-10 max-w-[1080px] mx-auto px-6 md:px-12 py-28 md:py-36 text-cream">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="font-cinzel text-gold text-[11px] tracking-[0.4em] uppercase mb-5">
            Reservations
          </p>
          <h2
            className="font-cormorant italic text-cream"
            style={{ fontSize: "clamp(40px, 5.5vw, 72px)", lineHeight: 1.05 }}
            data-testid="reservations-heading"
          >
            Join us at the table.
          </h2>
          <p className="font-jost text-cream/65 mt-5 text-[14px] md:text-[15px] tracking-wide" style={{ fontWeight: 300 }}>
            We look forward to welcoming you. Reservations recommended.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          onSubmit={submit}
          className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7"
          data-testid="reservations-form"
        >
          <Field
            label="Full Name"
            type="text"
            value={form.name}
            onChange={(v) => update("name", v)}
            testid="res-name"
          />
          <Field
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(v) => update("email", v)}
            testid="res-email"
          />
          <Field
            label="Date"
            type="date"
            value={form.date}
            onChange={(v) => update("date", v)}
            testid="res-date"
          />
          <SelectField
            label="Time"
            value={form.time}
            onChange={(v) => update("time", v)}
            options={["12:00", "13:00", "19:00", "20:00", "21:00"]}
            testid="res-time"
          />
          <SelectField
            label="Party Size"
            value={form.party}
            onChange={(v) => update("party", v)}
            options={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"]}
            testid="res-party"
          />
          <div className="md:col-span-2">
            <label className="block font-jost text-[10px] tracking-[0.4em] uppercase text-gold/80 mb-2">
              Special Requests
            </label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              className="field-underline resize-none"
              placeholder="Allergies, celebrations, table preferences…"
              data-testid="res-notes"
            />
          </div>

          <div className="md:col-span-2 mt-4 flex justify-center">
            <button
              type="submit"
              data-testid="reservations-submit"
              className="font-jost text-[13px] tracking-[0.3em] uppercase bg-gold text-espresso px-12 py-4 rounded-md hover:bg-gold-dark transition-colors duration-300"
              style={{ fontWeight: 500 }}
            >
              Request Table
            </button>
          </div>
        </motion.form>

        <div className="mt-20 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { t: "Address", d: ["Via Montenapoleone 12", "Milano, Italia 20121"] },
            { t: "Telephone", d: ["+39 02 1234 5678", "info@latavola.it"] },
            { t: "Hours", d: ["Tue–Sun · 12:00–15:00", "19:00–23:00"] },
          ].map((b, i) => (
            <div key={i}>
              <p className="font-cinzel text-gold text-[10px] tracking-[0.4em] uppercase mb-3">{b.t}</p>
              {b.d.map((line, j) => (
                <p key={j} className="font-jost text-cream/75 text-[14px]" style={{ fontWeight: 300 }}>
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-3">
          {ambianceStrip.map((src, i) => (
            <div key={i} className="aspect-[3/2] overflow-hidden rounded-lg">
              <img
                src={src}
                alt="La Tavola atmosphere"
                loading="lazy"
                className="w-full h-full object-cover sepia-soft"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type,
  value,
  onChange,
  testid,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  testid: string;
}) {
  return (
    <div>
      <label className="block font-jost text-[10px] tracking-[0.4em] uppercase text-gold/80 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field-underline"
        data-testid={testid}
        required={type !== "date" ? false : false}
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  testid,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  testid: string;
}) {
  return (
    <div>
      <label className="block font-jost text-[10px] tracking-[0.4em] uppercase text-gold/80 mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field-underline appearance-none cursor-pointer"
        data-testid={testid}
        style={{ background: "transparent" }}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-espresso text-cream">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
