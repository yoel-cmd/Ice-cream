// import "../style/style.css"
export default function Logo(props: { logo: string }) {
  return (
    <div className="logo">
      <h1>{props.logo}</h1>
    </div>
  );
}
