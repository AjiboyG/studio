import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { HeartHandshake, Users, BookOpen } from 'lucide-react';

const programs = [
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    title: 'Spiritual Counseling',
    description: 'One-on-one sessions to navigate life\'s challenges with faith-based guidance and support.',
    donation: 'Suggested Donation: $50/session',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Community Groups',
    description: 'Join small groups to connect with others, study scripture, and grow together in a supportive environment.',
    donation: 'Free to join',
  },
  {
    icon: <BookOpen className="h-10 w-10 text-primary" />,
    title: 'Weekly Bible Study',
    description: 'Deepen your understanding of the Word through our engaging and insightful weekly study sessions.',
    donation: 'Materials fee: $20',
  },
];

export function MinistryPrograms() {
  return (
    <section id="programs" className="py-16 bg-card/50">
       <div className="container animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Our Core Ministries
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Programs designed to nurture your spirit and strengthen your faith.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <Card key={program.title} className="flex flex-col text-center items-center p-6 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <CardHeader className="items-center">
                {program.icon}
                <CardTitle className="mt-4 font-headline">{program.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{program.description}</p>
              </CardContent>
              <CardFooter>
                <div className="text-sm font-semibold text-primary">
                  {program.donation}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
