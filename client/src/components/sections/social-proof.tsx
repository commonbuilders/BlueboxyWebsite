import { Star } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      quote: "My wife actually asked what changed. I'm more attentive, I remember the small things, and our relationship feels like when we were dating again.",
      author: "Michael R., married 8 years"
    },
    {
      quote: "I used to forget everything. Now I'm the one suggesting date nights and checking in when she's stressed. BlueBoxy made me the partner I always wanted to be.",
      author: "James T., together 5 years"
    },
    {
      quote: "It's not about the app doing the work for you — it's about having a system that helps you show up consistently. Game changer.",
      author: "David L., engaged"
    }
  ];

  const StarRating = () => (
    <div className="flex text-yellow-400 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={20} fill="currentColor" />
      ))}
    </div>
  );

  return (
    <section className="py-20 bg-muted dark:bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Join thousands of men who stopped hearing "you never..."
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card dark:bg-card p-8 rounded-xl shadow-lg">
                <StarRating />
                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                <p className="text-sm text-muted-foreground">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
