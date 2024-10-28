const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer id="footer" className="footer">
        <div className="container">
          <div className="copyright">
            Made with <span className="heart">❤</span> by
            <strong>
              <span className="highlight"> DEXBTHO </span>
            </strong>
            <div className="rights">
              © Copyright {currentYear} All Rights Reserved
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;