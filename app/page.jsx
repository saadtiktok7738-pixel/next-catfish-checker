import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Is that profile photo real?</h1>
      <p>Someone new keeps dodging video calls. Before you get attached, see where their photos show up.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>A profile photo turning up under another name is a warning sign, not a verdict.</small></p>
    </main>
  );
}
