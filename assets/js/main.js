(() => {
  "use strict";
  const config = window.SIMPRO_CONFIG || {};
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }
  // Local conversion hooks: dispatch events for future analytics integration.
  // No personal data is collected and no network request is made here.
  document.querySelectorAll("[data-simpro-event]").forEach(element => {
    element.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("simpro:conversion", {
        detail: { eventName: element.getAttribute("data-simpro-event"), page: window.location.pathname }
      }));
    });
  });
  document.querySelectorAll("[data-year]").forEach(node => {
    node.textContent = new Date().getFullYear();
  });
  const serviceSelect = document.querySelector("#service");
  if (serviceSelect) {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested) {
      const match = Array.from(serviceSelect.options).find(option => option.textContent.trim() === requested);
      if (match) serviceSelect.value = match.value;
    }
  }
  document.querySelectorAll("[data-selar-link]").forEach(link => {
    if (config.selarProductUrl) link.href = config.selarProductUrl;
  });
  const contactLinks = document.querySelector("#contact-links");
  if (contactLinks) {
    contactLinks.innerHTML = "";
    let count = 0;
    if (config.whatsappNumber) {
      const number = String(config.whatsappNumber).replace(/\D/g, "");
      if (number) {
        const a = document.createElement("a");
        a.href = `https://wa.me/${number}`;
        a.target = "_blank"; a.rel = "noopener noreferrer";
        a.textContent = "Contact via WhatsApp"; contactLinks.appendChild(a); count++;
      }
    }
    if (config.emailAddress) {
      const a = document.createElement("a");
      a.href = `mailto:${config.emailAddress}`;
      a.textContent = "Send an email"; contactLinks.appendChild(a); count++;
    }
    if (!count) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = "Verified contact details will be displayed here when configured.";
      contactLinks.appendChild(p);
    }
  }
  const form = document.querySelector("#enquiry-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.querySelector("#form-status");
      const data = new FormData(form);
      const lines = [
        "SIMPRO_DESIGN — PROJECT ENQUIRY",
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Service: ${data.get("service")}`,
        `Project description: ${data.get("description")}`,
        `Preferred deadline: ${data.get("deadline") || "Not specified"}`
      ];
      const message = lines.join("\n");
      window.dispatchEvent(new CustomEvent("simpro:conversion", { detail: { eventName: "enquiry_message_prepared", page: window.location.pathname } }));
      status.textContent = "Your enquiry message has been prepared below. It has not been sent. Copy it and send it using a verified contact channel.";
      const output = document.createElement("textarea");
      output.readOnly = true;
      output.rows = 9;
      output.value = message;
      output.setAttribute("aria-label", "Prepared enquiry message");
      output.style.width = "100%";
      output.style.marginTop = "12px";
      output.style.padding = "12px";
      output.style.border = "1px solid #CBD5E1";
      output.style.borderRadius = "8px";
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "btn btn-dark btn-small";
      copy.textContent = "Copy enquiry";
      copy.style.marginTop = "10px";
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(message);
          copy.textContent = "Copied";
        } catch (_) {
          output.focus(); output.select();
          copy.textContent = "Select and copy the message";
        }
      });
      status.replaceChildren(document.createTextNode("Your enquiry message has been prepared below. It has not been sent. Copy it and send it using a verified contact channel."), output, copy);
      status.classList.add("show");
      status.scrollIntoView({behavior: "smooth", block: "nearest"});
    });
  }
})();