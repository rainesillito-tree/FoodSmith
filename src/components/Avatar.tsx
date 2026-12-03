export default function Avatar({ user, size = 40 }: { user: { displayName: string; avatar: string | null }; size?: number }) {
  const style = { width: size, height: size };
  if (user.avatar)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/uploads/${user.avatar}`} alt="" style={style} className="rounded-full object-cover bg-forest-100 shrink-0" />;
  return (
    <span style={{ ...style, fontSize: size / 2.3 }} className="rounded-full bg-forest-100 text-forest-700 font-serif font-semibold flex items-center justify-center shrink-0">
      {user.displayName.slice(0, 1).toUpperCase()}
    </span>
  );
}
