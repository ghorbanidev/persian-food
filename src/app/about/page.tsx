import { Timeline } from "../_components/ui/timeline";
import { timelineEvents } from "@/data/about/timelineEvents";
import { ProfileCardList } from "../_components/features/CardProfile";
import { teamMembers } from "@/data/about/profileCardData";



export default function AboutPage() {
    return (
        <main className="bg-secondary py-44 px-4 text-white">
            <div className="pointer-events-none absolute left-1/2 -top-48 aspect-square w-10/12 -translate-x-1/2 rounded-full opacity-10 blur-3xl transition-transform duration-200 bg-info"></div>
            <section className="max-w-5xl mx-auto text-center mb-24">
                <h1 className="text-4xl font-bold mb-6 text-primary">درباره Persian Food</h1>
                <p className="text-lg leading-relaxed">
                    ما در Persian Food با عشق به غذاهای سنتی و کیفیت بالا، تلاش می‌کنیم تجربه‌ای بی‌نظیر از فست فود ایرانی را برای شما رقم بزنیم.
                    از مواد اولیه تازه، تیم حرفه‌ای و فضای دلنشین ما لذت ببرید.
                </p>
            </section>

            {/* Timeline Section */}
            <section className="max-w-6xl mx-auto mb-24">
                <h2 className="text-3xl font-bold text-center text-primary mb-12">مسیر رشد ما</h2>
                <Timeline events={timelineEvents} />
            </section>

            {/* Team Section */}
            <section className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-12 text-primary">تیم ما</h2>
                <ProfileCardList teamMembers={teamMembers} />
            </section>
        </main>
    );
}

