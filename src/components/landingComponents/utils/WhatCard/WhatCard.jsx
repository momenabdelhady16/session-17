export default function WhatCard({ p, author }) {
  return (
    <div className="w-full bg-white p-8 rounded-lg border border-gray-50">
      <p className="border-b border-b-orange-500 pb-6 mb-6">{p}</p>
      <p className="font-semibold text-orange-500 text-[17px]">{author}</p>
    </div>
  );
}
