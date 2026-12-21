Ganeshan R | Campaign Developer

Extract the entire ZIP, then open index.html in a current browser. No install
or build is needed. For hosting, keep the folders beside index.html.

Edit profile copy and contact links in index.html. The portrait and resume are
in assets. The site theme and layouts are in style.css. Gallery data, including
the poster time for each HTML5 ad, lives in projects.js. The original still
images and videos are in static and videos. Video thumbnails are in posters.

Each folder in banners includes an editable version of the supplied ad and a
self-contained preview.html. The gallery uses the latter so that the previews
work inside sandboxed frames. Click-throughs to external ad sites are disabled.
GSAP is bundled locally. Inter substitutes for missing brand fonts in the
HSBC, Mastercard/InstaShop and Dyson previews.

After editing a banner's source files, run python pack_banners.py in the
extracted folder with Python 3 to regenerate the previews. No Python tools
are needed to run the website or edit the main page.

The site includes the phone number, email address and downloadable PDF from
the resume. Review these details and the campaign assets before public sharing.
