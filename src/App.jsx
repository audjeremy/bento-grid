import Card, { CardTitle, CardText } from "./components/Card";
import CardMedia from "./components/CardMedia";

// images
import imgCreatePost from "./assets/illustration-create-post.webp";
import imgFiveStars from "./assets/illustration-five-stars.webp";
import imgSchedulePosts from "./assets/illustration-schedule-posts.webp";
import imgAIContent from "./assets/illustration-ai-content.webp";
import imgMultiplePlatforms from "./assets/illustration-multiple-platforms.webp";
import imgConsistentSchedule from "./assets/illustration-consistent-schedule.webp";
import imgAudienceGrowth from "./assets/illustration-audience-growth.webp";
import imgGrowFollowers from "./assets/illustration-grow-followers.webp";

export default function App() {
  return (
    <div className="min-h-dvh bg-white font-sans p-6">
      <main className="max-w-7xl mx-auto">
        {/* Mobile: 1 col (ordre DOM = ordre mobile)
            Tablet: 2 cols
            Desktop: 4 cols avec spans/placements */}
        <div
          className="
            grid gap-4
            md:grid-cols-2 md:auto-rows-[12rem]
            lg:grid-cols-4 lg:auto-rows-[10rem] lg:[grid-template-rows:repeat(6,_120px)]
            lg:[&>*]:h-full lg:[&>*]:min-h-0 lg:[&>*]:overflow-hidden
          "
        >

          {/* ====== 1) HERO violet (en 1er sur mobile) ====== */}
          <Card
            bgColor="bg-brandPurple-500"
            tone="text-white"
            className="md:col-span-2 md:row-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-2"
          >
            <div className="mx-auto flex flex-col items-center text-center gap-4">
              <h2 className="font-semibold leading-[1.1] tracking-tight text-[32px] sm:text-[40px] md:text-[56px]">
                Social Media <span className="text-brandYellow-500">10x</span>{" "}
                <em className="italic">Faster</em> with AI
              </h2>
              <img src={imgFiveStars} alt="5 star rating" className="h-7 md:h-9 w-auto object-contain" />
              <p className="text-white/85 text-sm md:text-base mt-1">
                Over 4,000 5–star reviews
              </p>
            </div>
          </Card>

          {/* ====== 2) Manage multiple accounts (blanc) ====== */}
          <Card
            bgColor="bg-white"
            className="md:row-span-2 lg:col-start-2 lg:row-start-3 lg:row-span-2"
          >
            <div className="-mx-6 -mt-6 px-6 pt-6 relative overflow-hidden">
              <div className="h-16 lg:h-20 relative">
                <img
                  src={imgMultiplePlatforms}
                  alt="@YourCo platforms"
                  className="absolute inset-0 h-full w-[135%] object-contain translate-x-6"
                />
              </div>
            </div>
            <h3 className="text-3xl font-semibold leading-tight tracking-tight text-balance">
              Manage multiple accounts and platforms.
            </h3>
          </Card>

          {/* ====== 3) Maintain schedule (jaune) ====== */}
          <Card
            bgColor="bg-brandYellow-500"
            className="md:row-span-2 lg:col-start-3 lg:row-start-3 lg:row-span-2"
          >
            <div className="h-full grid grid-rows-[auto_1fr_auto]">
              <h3 className="text-xl md:text-2xl font-medium leading-tight pr-1">
                Maintain a consistent posting schedule.
              </h3>
              <div />
              <img
                src={imgConsistentSchedule}
                alt="Schedule widget"
                className="row-start-3 justify-self-center w-auto max-h-32 md:max-h-40 lg:max-h-44 object-contain"
              />
            </div>
          </Card>

          {/* ====== 4) Schedule to social (violet clair) ====== */}
          <Card
            bgColor="bg-brandPurple-100"
            className="md:col-span-2 md:row-span-2 lg:col-start-4 lg:row-start-1 lg:row-span-4"
          >
            <h3 className="text-2xl md:text-3xl font-semibold leading-tight text-left">
              Schedule to<br />social media.
            </h3>
            {/* “carte blanche” qui dépasse légèrement visuellement */}
            <div className="mt-3 mx-1 sm:mx-2 rounded-2xl bg-white shadow-sm overflow-hidden">
              <img
                src={imgSchedulePosts}
                alt="Best time to post"
                className="block w-full h-auto max-h-64 md:max-h-72 object-contain"
              />
            </div>
            <p className="mt-4 text-black/70">
              Optimize post timings to publish content at the perfect time for your audience.
            </p>
          </Card>

          {/* ====== 5) Grow followers (grand violet) ====== */}
          <Card
            bgColor="bg-brandPurple-500"
            tone="text-white"
            className="md:col-span-2 md:row-span-2 lg:col-start-3 lg:col-span-2 lg:row-start-5 lg:row-span-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <CardMedia src={imgGrowFollowers} alt="Followers card" fit="contain" height="h-28 lg:h-full" />
              <h3 className="text-3xl font-medium leading-tight">
                Grow followers with non-stop content.
              </h3>
            </div>
          </Card>

          {/* ====== 6) >56% (blanc) ====== */}
          <Card
            bgColor="bg-white"
            className="md:row-span-2 lg:col-start-2 lg:row-start-5 lg:row-span-2"
          >
            <h3 className="text-5xl md:text-6xl font-semibold leading-none tracking-tight">
              &gt;56%
            </h3>
            <p className="text-black/70 mt-2">faster audience growth</p>
            <div className="mt-3 -mb-2 flex justify-center overflow-visible">
              <img
                src={imgAudienceGrowth}
                alt="Audience growth avatars"
                className="h-16 md:h-[72px] w-auto object-contain"
              />
            </div>
          </Card>

          {/* ====== 7) Create & schedule (jaune clair) ====== */}
          <Card
            bgColor="bg-brandYellow-100"
            className="md:row-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-3"
          >
            <h2 className="mt-1 text-3xl md:text-4xl font-semibold leading-[0.9] tracking-tight">
              Create and<br />
              schedule<br />
              content <span className="text-brandPurple-500 italic">quicker.</span>
            </h2>
            <div className="mt-4 flex justify-center">
              <img
                src={imgCreatePost}
                alt="Create post illustration"
                className="w-40 md:w-48 object-contain"
              />
            </div>
          </Card>

          {/* ====== 8) Write with AI (jaune clair) ====== */}
          <Card
            bgColor="bg-brandYellow-100"
            className="md:row-span-2 lg:col-start-1 lg:row-start-4 lg:row-span-3"
          >
            <CardTitle className="text-2xl font-medium">
              Write your content using AI.
            </CardTitle>
            <CardMedia
              src={imgAIContent}
              alt="AI content"
              fit="contain"
              height="h-40 lg:h-full"
            />
          </Card>

        </div>
      </main>
    </div>
  );
}