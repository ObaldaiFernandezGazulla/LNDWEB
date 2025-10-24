// Mobile Nav
class NavController {
  constructor() {
    this.navToggle = document.getElementById('nav-toggle');
    this.mobileMenu = document.getElementById('mobile-menu');
    this.mobileClose = document.getElementById('mobile-close');
    this.init();
  }
  init() {
    this.navToggle.addEventListener('click', () => this.mobileMenu.hidden = false);
    this.mobileClose.addEventListener('click', () => this.mobileMenu.hidden = true);
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => this.mobileMenu.hidden = true);
    });
  }
}

// Lightbox
class ImageLightbox {
  constructor() {
    this.images = Array.from(document.querySelectorAll('.gallery-item img')).map(img => ({ src: img.src, alt: img.alt || '' }));
    this.currentIndex = 0;
    this.lightbox = document.getElementById('lightbox');
    this.imageEl = document.getElementById('lightbox-image');
    this.captionEl = document.getElementById('lightbox-caption');
    this.closeButton = document.getElementById('lightbox-close');
    this.nextButton = document.getElementById('lightbox-next');
    this.prevButton = document.getElementById('lightbox-prev');
    this.bindEvents();
  }
  bindEvents() {
    document.querySelectorAll('.gallery-item').forEach((button,i)=> button.addEventListener('click',()=> this.open(i)));
    this.closeButton.addEventListener('click',()=> this.close());
    this.nextButton.addEventListener('click',()=> this.next());
    this.prevButton.addEventListener('click',()=> this.prev());
    document.addEventListener('keydown', e => {
      if (!this.lightbox.hidden) {
        if(e.key==='Escape') this.close();
        if(e.key==='ArrowRight') this.next();
        if(e.key==='ArrowLeft') this.prev();
      }
    });
  }
  open(i) { this.currentIndex=i; this.update(); this.lightbox.hidden=false; }
  close() { this.lightbox.hidden=true; }
  next() { this.currentIndex=(this.currentIndex+1)%this.images.length; this.update(); }
  prev() { this.currentIndex=(this.currentIndex-1+this.images.length)%this.images.length; this.update(); }
  update() { const item=this.images[this.currentIndex]; this.imageEl.src=item.src; this.imageEl.alt=item.alt; this.captionEl.textContent=item.alt; }
}

// Init
document.addEventListener('DOMContentLoaded', ()=>{
  new NavController();
  new ImageLightbox();
});
