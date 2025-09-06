"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Features, Pricing, FAQ } from "@/components/site/sections";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-6 py-24 text-center">
        <motion.div
          className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-primary" /> Powered by Gemini API
        </motion.div>
        <motion.h1
          className="text-balance text-4xl md:text-6xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Turn your selfies into
          <span className="from-primary to-purple-600 bg-gradient-to-r bg-clip-text text-transparent"> LinkedIn-ready</span>{" "}
          headshots in 1 click
        </motion.h1>
        <motion.p
          className="mt-4 text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          Upload a selfie, pick a style, and let AI create a professional headshot ready for your profile.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center gap-3"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
        >
          <Button asChild size="lg">
            <Link href="/upload">Get started</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#examples">See examples</Link>
          </Button>
        </motion.div>
      </section>

      <section id="examples" className="container mx-auto px-6 pb-24 grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <Card className="hover:border-primary/40 transition-colors">
          <CardHeader>
            <CardTitle>Before</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square relative overflow-hidden rounded-md border bg-muted">
              <Image src="/display_before.jpg" alt="Before" fill className="object-cover" />
            </div>
          </CardContent>
        </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}>
        <Card className="hover:border-primary/40 transition-colors ring-1 ring-primary/10">
          <CardHeader>
            <CardTitle>After</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square relative overflow-hidden rounded-md border bg-muted">
              <Image src="/display_after.png" alt="After" fill className="object-cover" />
            </div>
          </CardContent>
        </Card>
        </motion.div>
      </section>
  <Features />
  <Pricing />
  <FAQ />
    </main>
  );
}
