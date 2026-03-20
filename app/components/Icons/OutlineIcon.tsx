type Props = {
  /** The size of the icon, 24px is default to match standard icons */
  size?: number;
  /** Whether the safe area should be removed and have graphic across full size */
  cover?: boolean;
};

export default function ViphapIcon({ size = 24, cover = false }: Props) {
  return (
    <img
      src="/images/icon-192.png"
      alt="Viphap Workspace"
      width={size}
      height={size}
      style={{
        objectFit: cover ? "cover" : "contain",
      }}
    />
  );
}
