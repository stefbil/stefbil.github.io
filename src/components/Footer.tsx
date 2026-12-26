const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="section-container">
        <p className="text-center font-mono text-sm text-muted-foreground">
          © {currentYear} Stefanos Biliousis. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
