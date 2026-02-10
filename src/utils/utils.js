import animationData from "../assets/lottie-json.json";

//check valid by passing regex
export const isValid = (regex, value) => {
  return regex.test(value);
};

export const appThemes = [
  "bg-[#712c4a57] text-[#ff006e] border-[1px] border-[#ff006faa]",
  "bg-[#ffd60a2a] text-[#ffd60a] border-[1px] border-[#ffd60abb]",
  "bg-[#06d6a02a] text-[#06d6a0] border-[1px] border-[#06d6a0bb]",
  "bg-[#4cc9f02a] text-[#4cc9f0] border-[1px] border-[#4cc9f0bb]",
];

export const getTheme = (color) => {
  if (color >= 0 && color < appThemes.length) {
    return appThemes[color];
  }
  return appThemes[0];
};

export const animationDefaultOption = {
  loop: true,
  autoplay: true,
  animationData,
};

export const debounce = (fn) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, 1000);
  };
};
