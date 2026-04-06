import Header from "./components/Header";
import MuiThemeProvider from "./components/ThemeProvider";
import { AuthProvider } from "./components/AuthContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MuiThemeProvider>
          <AuthProvider>
            <Header />
            {children}
          </AuthProvider>
        </MuiThemeProvider>
      </body>
    </html>
  );
}