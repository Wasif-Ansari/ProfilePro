"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export function Features() {
  const items = [
    { title: "Studio Quality", text: "Clean backgrounds, professional lighting, and crisp details." },
    { title: "Multiple Styles", text: "Formal suit, blazer on white, or corporate casual — you choose." },
    { title: "Privacy First", text: "Your images are processed securely and never shared." },
  ];
  return (
    <section className="container mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
      {items.map((i, idx) => (
        <motion.div key={i.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.06 }}>
          <Card className="hover:border-primary/40 transition-colors">
            <CardHeader>
              <CardTitle>{i.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{i.text}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Starter</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">$5</p>
            <p className="text-sm text-muted-foreground">1 headshot, standard styles</p>
          </CardContent>
        </Card>
        <Card className="md:col-span-1 ring-2 ring-primary/30">
          <CardHeader>
            <CardTitle>Pro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">$12</p>
            <p className="text-sm text-muted-foreground">3 headshots, all styles, priority processing</p>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Team</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Custom</p>
            <p className="text-sm text-muted-foreground">For hiring teams and events</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function FAQ() {
  const faqs = [
    { q: "How long does it take?", a: "Usually under a minute depending on demand." },
    { q: "Do you store my photos?", a: "We only store your generated result for your session unless you choose to download." },
    { q: "What styles are supported?", a: "Formal suit, blazer on white, and corporate casual, with more coming soon." },
  ];
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-3 gap-6">
        {faqs.map((f, idx) => (
          <motion.div key={f.q} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{f.q}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{f.a}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
