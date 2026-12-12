/** Wraps each word in a masked span so GSAP can rise the words line by line. */
export default function SplitWords({ text }) {
  return text.split(' ').map((word, index, words) => (
    <span key={`${word}-${index}`}>
      <span className="w"><span className="w__in">{word}</span></span>
      {index < words.length - 1 ? ' ' : null}
    </span>
  ));
}
