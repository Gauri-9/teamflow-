export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: { 50:"#eef4ff",100:"#dbe6ff",500:"#4f7cff",600:"#3b63e6",700:"#2f4fb8" }
      },
      boxShadow: { soft: "0 10px 30px -12px rgba(31,41,55,0.25)" }
    }
  },
  plugins: []
};
