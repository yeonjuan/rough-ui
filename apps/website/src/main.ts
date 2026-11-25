import "@rough-ui/web-components";
import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app not found");

app.innerHTML = `
  <h1>rough-ui</h1>
  <section><rough-strikethrough>기본 취소선 텍스트</rough-strikethrough></section>
  <section><rough-strikethrough roughness="3">roughness=3 더 떨리는 선</rough-strikethrough></section>
  <section><rough-strikethrough passes="4" class="thick">passes=4 두껍게 겹친 선</rough-strikethrough></section>
  <section><rough-strikethrough class="red" roughness="2">색/굵기 커스텀</rough-strikethrough></section>
  <section>
    <rough-strikethrough seed="42">seed=42</rough-strikethrough>
    /
    <rough-strikethrough seed="42">seed=42 (동일해야함)</rough-strikethrough>
  </section>
  <section><rough-box>rough-box 기본</rough-box></section>
  <section><rough-box roughness="4">roughness=4</rough-box></section>
  <section><rough-box seed="7">seed=7</rough-box> <rough-box seed="7">seed=7 (동일해야함)</rough-box></section>
  <section><rough-underline>기본 밑줄 텍스트</rough-underline></section>
  <section><rough-underline roughness="3">roughness=3 더 떨리는 선</rough-underline></section>
  <section><rough-underline passes="4" class="thick">passes=4 두껍게 겹친 선</rough-underline></section>
  <section><rough-underline seed="9">seed=9</rough-underline> <rough-underline seed="9">seed=9 (동일해야함)</rough-underline></section>
  <section><rough-circle>rough-circle 기본</rough-circle></section>
  <section><rough-circle roughness="3">roughness=3</rough-circle></section>
  <section><rough-circle seed="3">짧음</rough-circle> <rough-circle seed="11">seed=11</rough-circle></section>
`;
