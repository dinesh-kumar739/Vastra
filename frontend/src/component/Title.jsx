function Title({ text1, text2, light = false, align = "center" }) {
  return (
    <div className={`w-full flex flex-col gap-2 ${
      align === "left" ? "items-start text-left" : "items-center text-center"
    }`}>
      <h2 className={`font-serif text-2xl sm:text-3xl md:text-4xl tracking-wide ${
        light ? "text-[#FAF9F6]" : "text-[#182B32]"
      }`}>
        {text1}{" "}
        <span className="text-[#B77B54]">{text2}</span>
      </h2>
      <span className="w-14 h-[2px] bg-[#B77B54]" />
    </div>
  );
}

export default Title;