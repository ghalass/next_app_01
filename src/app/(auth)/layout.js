// 👉 app/(auth)/layout.js

export default function AuthLayout({ children }) {
    return (
        <div className="flex">
            <section className="">{children}</section>
        </div>
    );
}
