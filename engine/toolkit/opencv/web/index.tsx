// The opencv toolkit's web part: the Board `image` instrument (opencv/view), the kit's Image face
// (@paperboatlab/ui/plot, paperboat-ui#255) with the view block's name. The face is shared: Simplicial's Board
// draws a picture with it too when this part isn't loaded (a station that links opencv from Paperboat's build image).
// The page calls register(host); `react` and `@paperboatlab/ui` are the page's own (the bundle keeps them external).
import { ImageInstrument } from "@paperboatlab/ui/plot";

type ImageProps = { name: string; latest: unknown; idle: boolean; inputs?: string[]; sources?: Record<string, { label: string }> };
type Host = {
  registerInstrument: (
    kind: string,
    renderer: (props: ImageProps) => unknown,
    options?: { size?: string; order?: number },
  ) => void;
};

/** The latest frame, a data URL, fitted to the screen; the dashed frame before the first one. */
function Image({ name, latest, idle, inputs, sources }: ImageProps) {
  return <ImageInstrument name={name} detail={sources?.[inputs?.[0] ?? "image"]?.label} src={latest} idle={idle} />;
}

export function register(host: Host) {
  host.registerInstrument("image", Image, { size: "large", order: 1 });
}
