
import FadeIn from "../component/Animation/FadeIn";
import ContactForm from "../component/Contact/Contactform";
import ContactInfo from "../component/Contact/Contactinfo";
import FAQSection from "../component/Contact/FAQSection";
export const metadata = {
    title: "Contact | Sebascript",
    description:
        "Get in touch for freelance work, internships, collaborations, or software development projects.",
};
import Image from "next/image";

export default function ContactPage() {
    return (
        <>
            <section className="w-full">
                <div className="relative">
                    <div className="relative h-96 w-full">
                        <Image
                            src="/images/WhiteThemeBackground.jpg"
                            alt=""
                            fill
                            priority
                            className="object-cover dark:hidden"
                        />

                        <Image
                            src="/images/background-contact.jpg"
                            alt=""
                            fill
                            priority
                            className="hidden object-cover dark:block"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent"></div>
                    </div>

                    <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 px-4 md:px-8 lg:px-12 xl:px-24">
                        <FadeIn>
                            <span className="font-montserrat text-lg font-bold uppercase">
                                Sebascript
                            </span>
                        </FadeIn>

                        <FadeIn>
                            <h1 className="mt-2 font-montserrat text-6xl font-bold uppercase md:text-7xl lg:text-8xl">
                                Contact <span className="text-primary">Us</span>
                            </h1>
                        </FadeIn>

                        <FadeIn>
                            <p className="mt-4 max-w-2xl font-montserrat text-sm leading-7 text-gray-700 dark:text-gray-300 md:text-base">
                                Have a project idea, a question, or simply want to connect?
                                Feel free to reach out and let&apos;s discuss how we can
                                create something meaningful together.
                            </p>
                        </FadeIn>
                    </div>
                </div>
            </section>

            <section className="w-full px-4 md:px-8 lg:px-12 xl:px-24 py-24">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
                    <ContactInfo />
                    <ContactForm />
                </div>
                <FAQSection />
            </section>
        </>
    );
}