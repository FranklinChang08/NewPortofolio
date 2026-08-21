import Image from "next/image";
import ProjectsGrid from "../component/Projects/ProjectGrid";
import FadeIn from "../component/Animation/FadeIn";

export const metadata = {
  title: "Projects | Sebascript",
  description:
    "Explore my software development projects, including web applications, personal projects, and other technical work.",
};

export default function Project() {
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

            <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
          </div>

          <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 px-4 md:px-8 lg:px-12 xl:px-24">
            <FadeIn>
              <span className="font-montserrat text-lg font-bold uppercase text-primary">
                Sebascript
              </span>
            </FadeIn>
            <FadeIn>
              <h1 className="mt-2 font-montserrat text-6xl font-bold uppercase md:text-7xl lg:text-8xl">
                Projects
              </h1>
            </FadeIn>

            <FadeIn>
              <p className="mt-4 max-w-2xl font-montserrat text-sm leading-7 text-gray-700 dark:text-gray-300 md:text-base">
                Explore a collection of projects I have built throughout my
                learning journey, from web applications and management systems
                to personal projects that showcase my skills and experience.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="project-highlight">
        <div className="flex w-full flex-col items-center justify-center gap-4 px-4 py-24 md:px-8 lg:px-12 xl:px-24">
          <FadeIn>
            <h2 className="mb-2 text-6xl font-bebas-neue">
              Featured Projects
            </h2>
          </FadeIn>

          <FadeIn>
            <p className="w-full text-center text-sm text-gray-600 dark:text-gray-300 md:text-base lg:w-3/4 font-montserrat">
              A selection of software engineering projects that demonstrate my
              ability to design scalable systems, implement clean architecture,
              and solve real-world problems through efficient and maintainable
              code.
            </p>
          </FadeIn>

          <ProjectsGrid />
        </div>
      </section>
    </>
  );
}