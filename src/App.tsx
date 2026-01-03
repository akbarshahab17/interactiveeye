import React from 'react'

import { EyeCard } from "./components/EyeCard";

function Attribution() {
  return (
    <div className="w-full flex justify-center mt-4">
      
    </div>
  );
}

function Link() {
  return (
    <div className="w-full flex justify-center mt-4">
      
    </div>
  );
}

export default function App() {
  return (
    
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center sm:p-4"
        style={{ backgroundColor: "var(--cookie-monster-blue)" }}
      >
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border flex flex-row gap-2 items-center justify-center sm:p-[24px] size-full">
            <EyeCard />
          </div>
        </div>
        <Link />
        <Attribution />
      </div>
    
  );
}