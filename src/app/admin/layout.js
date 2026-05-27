export const metadata = {
  title: "Admin Dashboard | Hair Pixel",
  description: "Manage content for Hair Pixel salon website.",
};

export default function AdminLayout({ children }) {
  // We use a clean layout for the admin, without the public navbar/footer
  return <div className="admin-root">{children}</div>;
}
