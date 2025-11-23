"use client";

import { motion } from "framer-motion";
import { Sprout } from "lucide-react";

import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen stripe-background flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl bg-cream-bg rounded-xl shadow-2xl p-8 md:p-12"
      >
        {/* Top Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Sprout className="w-12 h-12 text-primary-green" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary-red rounded-full"></div>
          </div>
        </div>

        {/* Pre-Header with Logos */}
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="w-32 h-32 relative">
            <Image
              src="/E&L_Logo_Green.png?v=2"
              alt="E&L Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="text-center text-sm md:text-base font-sans font-semibold uppercase tracking-wider text-text-dark">
            JOIN US FOR A
          </p>
          <div className="w-32 h-32 relative">
            <Image
              src="/Vault_Logo_Red.png?v=2"
              alt="Vault Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Main Header */}
        <h1 className="text-center text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-red mb-6">
          CHRISTMAS PARTY
        </h1>

        {/* Date & Time */}
        <div className="text-center mb-6 space-y-2">
          <p className="text-lg md:text-xl font-sans font-bold uppercase text-text-dark">
            SUNDAY, DECEMBER 21ST
          </p>
          <p className="text-xl md:text-2xl font-sans font-bold text-primary-red">
            4-8PM
          </p>
        </div>

        {/* Description */}
        <p className="text-center text-base md:text-lg font-sans font-semibold uppercase tracking-wide text-text-dark mb-8">
          FOOD, GIFTS, AND DRINKS! HOLIDAY FUN AWAITS!
        </p>

        {/* Location */}
        <div className="text-center mb-8">
          <p className="text-sm md:text-base font-sans font-medium text-text-dark">
            THE VAULT - 59 S MAIN ST. LINTON, IN 47441
          </p>
        </div>

        {/* RSVP Form */}
        <div className="flex justify-center mb-8 w-full">
          <div className="w-full max-w-full overflow-hidden rounded-lg">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSevr3b35Sm8PibW99WCr5mh61Uh93cavtoK8UOA5ukOwXvsCA/viewform?embedded=true"
              width="640"
              height="2198"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              className="w-full max-w-full"
              title="RSVP Form"
            >
              Loading…
            </iframe>
          </div>
        </div>

        {/* Footer Logos */}
        <div className="flex justify-center items-center gap-8 md:gap-12 pt-6 border-t border-gray-300">
          <div className="text-center">
            <p className="text-sm md:text-base font-sans font-semibold text-text-dark">
              E&L Services
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm md:text-base font-sans font-semibold text-text-dark">
              The Vault
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
