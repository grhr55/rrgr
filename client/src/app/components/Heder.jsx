"use client";

import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function FullStackPortfolio() {
  const [products, setProducts] = useState([]);
  const [showProjects, setShowProjects] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/portfolio"); // Подключаем API route
      if (!res.ok) throw new Error("Ошибка загрузки данных");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Ошибка при загрузке товаров:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const skills = [
    "HTML", "CSS", "JavaScript", "React", "Node.js",
    "Next.js", "TailwindCSS", "MongoDB", "Telegram Web App",
    "Python", "GitHub", "Figma"
  ];

  return (
    <>
      <Head>
        <title>Full-Stack Developer Portfolio | Rocetk66</title>
        <meta name="description" content="Full-Stack Developer Portfolio - Explore my projects and skills in web development." />
        <meta name="keywords" content="full-stack developer, portfolio, web development, React, Node.js, Next.js, TailwindCSS, MongoDB, Python, GitHub, Figma" />
      </Head>

      <div className="w-screen min-h-screen flex flex-col items-center justify-center text-center text-white p-6 relative overflow-hidden bg-animated">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <h1 className="text-[clamp(33px,9vw,70px)] font-extrabold mb-4 drop-shadow-lg leading-tight">
            Hi, I'm a Full-Stack Developer + SEO
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-md">
            I create modern, dynamic websites using the latest technologies.
          </p>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {skills.map((skill, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.1, backgroundColor: "#ffffff30" }}
              className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm md:text-base font-semibold transition-all cursor-default shadow-md"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <button
            onClick={() => setShowProjects(true)}
            className="px-8 py-4 rounded-xl text-white font-bold border border-white hover:bg-white hover:text-black transition-all hover:scale-105 shadow-lg"
          >
            Portfolio
          </button>

          <a href="https://t.me/Rocetk66" rel="noopener noreferrer">
            <button className="px-8 py-4 rounded-xl text-white font-bold border border-white hover:bg-white hover:text-black transition-all hover:scale-105 shadow-lg">
              Contacts
            </button>
          </a>

          <Link href="/praus">
            <button className="px-8 py-4 rounded-xl text-white font-bold border border-white hover:bg-white hover:text-black transition-all hover:scale-105 shadow-lg">
              Price
            </button>
          </Link>
        </motion.div>

       
        {showProjects && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                className="bg-white/10 p-4 rounded-xl shadow-lg backdrop-blur-sm border border-white/20 flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold mb-2 text-center">{product.title}</h3>
                <p className="text-gray-300 mb-4 text-center">{product.description}</p>
                <Image
                  src={product.imageUrl}
                  alt={product.title}
                  width={500}
                  height={300}
                  className="rounded-lg object-cover mb-4"
                  loading="lazy"
                />
                {product.figma && (
                  <a href={product.figma} target="_blank" rel="noopener noreferrer" className="mb-2 w-full">
                    <button className="w-full px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-all">
                      Дизайн макет
                    </button>
                  </a>
                )}
                {product.orig && (
                  <a href={product.orig} target="_blank" rel="noopener noreferrer" className="mb-2 w-full">
                    <button className="w-full px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-all">
                      Верстка
                    </button>
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
