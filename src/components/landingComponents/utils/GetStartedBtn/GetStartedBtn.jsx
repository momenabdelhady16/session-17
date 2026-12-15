
export default function GetStartedBtn({
  bg = "",
  text = "",
  hover = "",
  border = "",
  children = "Get Started",
}) {
  return (
    <button
      className={`cursor-pointer w-fit h-fit py-3 px-4 md:px-6 rounded-lg font-[500] text-[clamp(16px,3vw,18px)] ${bg} ${text} ${hover} ${border}`}
    >
      {children}
    </button>
  );
}