/* Footer Styles */
.footer {
  background-color: #000000;
  color: #ffffff;
  border-top: 1px solid #333;
  padding: 40px 20px 20px;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.main-section {
  text-align: left;
}

.footer-title {
  color: #ff0000;
  font-family: 'Oswald', sans-serif;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 0 15px 0;
  text-transform: uppercase;
}

.footer-description {
  color: #cccccc;
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
  max-width: 500px;
}

.links-contact-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.section-title {
  color: #ff0000;
  font-family: 'Oswald', sans-serif;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0 0 15px 0;
  text-transform: uppercase;
}

.links-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

.footer-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #ff0000;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-item {
  color: #cccccc;
  font-size: 0.95rem;
  margin: 0;
}

.footer-bottom {
  max-width: 1200px;
  margin: 40px auto 0;
  padding-top: 20px;
  border-top: 1px solid #333;
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
}

.copyright {
  color: #999999;
  font-size: 0.9rem;
  text-align: center;
}

.legal-links {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legal-link {
  color: #999999;
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.3s ease;
}

.legal-link:hover {
  color: #ff0000;
}

.separator {
  color: #666666;
  font-size: 0.85rem;
}

/* Desktop Footer */
@media (min-width: 768px) {
  .footer-content {
    flex-direction: row;
    justify-content: space-between;
    gap: 60px;
  }

  .links-contact-section {
    flex-direction: row;
    gap: 60px;
  }

  .links-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}