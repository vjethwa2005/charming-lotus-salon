
const Footer = () => {
  const footerInfo = {
    line: "Beauty begins with you.",
    center: "You have it in you.",
    address: "Near M.B park, Chikhli Road, Vyara",
    phone: "Demo - 9889560031",
    time: "9:00 – 18:00",
    links: [
      { platform: "Instagram", url: "https://instagram.com/" },
      { platform: "YouTube", url: "https://youtube.com/" },
      { platform: "Facebook", url: "https://facebook.com/" },
      { platform: "Twitter", url: "https://x.com/" },
    ],
  };

  return (
    <footer className="mt-16 w-full bg-lotus-dark/30 px-5 py-10 text-lotus-pink sm:mt-24 sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4 lg:gap-12">

        {/* Brand */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-playfair text-base tracking-wider sm:text-lg">
            LOTUS MAKES YOU SHINE
          </h2>

          <div className="h-px w-10 bg-lotus-brown" />

          <p className="max-w-xs text-sm leading-7 text-lotus-light/80">
            {footerInfo.line}
          </p>
        </div>

        {/* Philosophy */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-playfair text-base tracking-wider sm:text-lg">
            OUR PHILOSOPHY
          </h2>

          <div className="h-px w-10 bg-lotus-brown" />

          <p className="max-w-xs text-sm leading-7 text-lotus-light/80">
            {footerInfo.center}
          </p>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-playfair text-base tracking-wider sm:text-lg">
            CONTACT
          </h2>

          <div className="h-px w-10 bg-lotus-brown" />

          <p className="max-w-xs break-words text-sm leading-6 text-lotus-light/80">
            {footerInfo.address}
          </p>

          <a
            href={`tel:${footerInfo.phone}`}
            className="text-sm text-lotus-light/80 transition-colors hover:text-lotus-pink"
          >
            {footerInfo.phone}
          </a>

          <p className="text-sm text-lotus-light/80">
            {footerInfo.time}
          </p>
        </div>

        {/* Social links */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="font-playfair text-base tracking-wider sm:text-lg">
            FOLLOW US
          </h2>

          <div className="h-px w-10 bg-lotus-brown" />

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:flex-col sm:gap-3">
            {footerInfo.links.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-lotus-light/80 transition-colors duration-300 hover:text-lotus-pink"
              >
                {link.platform}
                <span className="ml-2 text-lotus-brown">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom divider and copyright */}
      <div className="mx-auto mt-10 max-w-6xl sm:mt-12">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-lotus-brown/50 to-transparent" />

        <p className="pt-5 text-center text-[10px] leading-6 tracking-wider text-lotus-light/50 sm:pt-6 sm:text-xs">
          © {new Date().getFullYear()} Lotus Beauty Parlour. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
