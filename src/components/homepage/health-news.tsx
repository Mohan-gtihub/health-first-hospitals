import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";

const articles = [
  {
    id: 'article-1',
    title: "10 Tips for a Heart-Healthy Diet",
    excerpt: "Learn how small changes to your diet can make a big impact on your cardiovascular health.",
    imageId: "blog-1-health",
    slug: "/blog/heart-healthy-diet"
  },
  {
    id: 'article-2',
    title: "Understanding Your Diagnostic Reports",
    excerpt: "A simple guide to making sense of your blood test results and other diagnostic reports.",
    imageId: "blog-2-reports",
    slug: "/blog/understanding-reports"
  },
  {
    id: 'article-3',
    title: "The Importance of Regular Check-ups",
    excerpt: "Why preventive care and regular visits to your doctor are crucial for long-term wellness.",
    imageId: "blog-3-checkups",
    slug: "/blog/regular-checkups"
  },
];

export function HealthNews() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Latest Health Insights
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Stay informed with the latest news and tips from our health experts.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const articleImage = PlaceHolderImages.find(p => p.id === article.imageId);
            return (
              <Card key={article.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col group">
                {articleImage && (
                  <Link href={article.slug} className="block overflow-hidden">
                    <Image
                      src={articleImage.imageUrl}
                      alt={`Image for article: ${article.title}`}
                      width={600}
                      height={400}
                      className="object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={articleImage.imageHint}
                    />
                  </Link>
                )}
                <CardHeader>
                  <h3 className="text-xl font-semibold leading-snug">
                    <Link href={article.slug} className="hover:text-primary transition-colors">{article.title}</Link>
                  </h3>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground line-clamp-3">{article.excerpt}</p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link href={article.slug} className="font-semibold text-primary hover:underline">
                    Read More <MoveRight className="inline h-4 w-4" /></Link>
                </div>
              </Card>
            );
          })}
        </div>
         <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">Visit Our Blog <MoveRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
