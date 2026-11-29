/** Map an original public image to its pre-generated 960w webp in /public/opt (see scripts in TODO). */
export function opt(src?: string) {
  if (!src) return src;
  const m = src.match(/^\/(work|process|rafiq)\/(.+)\.(webp|jpe?g|png)$/);
  return m ? `/opt/${m[1]}-${m[2]}.webp` : src;
}
