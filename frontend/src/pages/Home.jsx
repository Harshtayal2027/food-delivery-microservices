import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function Home() {
  return (
    <>
      <Navbar />

      <section
        className="
        min-h-screen
        bg-gradient-to-br
        from-orange-50
        to-white
        flex
        items-center
        justify-center
        px-6
        "
      >
        <div className="text-center">

          <motion.h1
            initial={{
              opacity: 0,
              y: -40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
            text-6xl
            font-bold
            text-gray-800
            "
          >
            Find Your
            <span className="text-orange-500">
              {" "}
              Favorite Food
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
              duration: 1,
            }}
            className="
            text-gray-500
            text-xl
            mt-6
            max-w-2xl
            "
          >
            Discover amazing restaurants
            and order your favorite meals
            instantly.
          </motion.p>

          <motion.button
            initial={{
              scale: 0.8,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              delay: 1,
            }}
            className="
            mt-10
            bg-orange-500
            text-white
            px-8
            py-4
            rounded-full
            text-lg
            shadow-lg
            hover:bg-orange-600
            hover:scale-105
            transition
            "
          >
            Order Now
          </motion.button>

        </div>
      </section>
    </>
  );
}

export default Home;