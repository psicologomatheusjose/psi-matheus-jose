// WhatsApp
// Se a pessoa chegou pelo /links (?de=instagram, tiktok...), a mensagem diz de onde ela veio.
// Botões com data-tema mandam também o assunto (ex.: "superar um término").
(function(){
  const ORIGENS = {instagram:"Instagram", tiktok:"TikTok", google:"Google", facebook:"Facebook"};
  let de = "";
  try { de = (new URLSearchParams(location.search).get("de") || "").toLowerCase(); } catch(e) {}
  const origem = ORIGENS[de] ? "vim pelo " + ORIGENS[de] + " (pelo seu site)" : "vim pelo seu site";
  const base = "https://wa.me/5511942278921?text=";
  document.querySelectorAll("a.wa").forEach(a=>{
    const tema = a.dataset.tema;
    const msg = tema
      ? "Olá Matheus, " + origem + " e gostaria de conversar sobre " + tema + "."
      : "Olá Matheus, " + origem + " e gostaria de saber mais sobre o seu trabalho.";
    a.href = base + encodeURIComponent(msg); a.target = "_blank"; a.rel = "noopener";
  });
  // mantém o ?de= ao ir de uma página para a outra
  if (de) document.querySelectorAll("a[data-keep]").forEach(a=>{const [p,h]=a.getAttribute("href").split("#");a.href=p+"?de="+encodeURIComponent(de)+(h?"#"+h:"")});
})();

