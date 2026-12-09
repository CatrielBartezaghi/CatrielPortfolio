(() => {
  const sheet = document.querySelector('.cv-sheet');
  const content = document.querySelector('.cv-content');
  const status = document.querySelector('.cv-fit-status');
  const spanish = document.documentElement.lang === 'es';

  window.validateResumeLayout = () => {
    const bounds = content.getBoundingClientRect();
    const pixelsPerMm = sheet.getBoundingClientRect().width / 210;
    const tolerance = 0.75;
    const issues = new Set();
    const bodyFontPt = Number.parseFloat(getComputedStyle(sheet).fontSize) * 0.75;
    if (bodyFontPt < 10.5) {
      issues.add(spanish ? 'Cuerpo menor a 10,5 puntos' : 'Body text below 10.5 points');
    }
    let bottom = bounds.top;
    let horizontalOverflow = false;

    const inspectRect = (rect, element) => {
      bottom = Math.max(bottom, rect.bottom);
      const outsideWidth = rect.left < bounds.left - tolerance || rect.right > bounds.right + tolerance;
      horizontalOverflow ||= outsideWidth;
      if (outsideWidth || rect.bottom > bounds.bottom + tolerance) {
        const section = element.closest('section');
        issues.add(section?.querySelector('h2, h3')?.textContent || element.textContent.slice(0, 70));
      }
    };

    for (const element of content.querySelectorAll('*')) {
      inspectRect(element.getBoundingClientRect(), element);
      const style = getComputedStyle(element);
      const containsText = element.textContent.trim().length > 0;
      const clipsText = ['hidden', 'clip'].includes(style.overflowY) || ['hidden', 'clip'].includes(style.overflowX);
      const hidesText = style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0;
      if (containsText && (clipsText || hidesText || Number(style.webkitLineClamp) > 0)) {
        issues.add(spanish ? 'Contenido oculto por estilos' : 'Content hidden by styles');
      }
      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) inspectRect(rect, element);
      }
    }

    const overflowMm = Math.max(0, (bottom - bounds.bottom) / pixelsPerMm);
    return { valid: issues.size === 0, overflowMm, horizontalOverflow, issues: [...issues] };
  };

  const updateStatus = () => {
    // Measure the print layout even when the reader is using the narrow screen layout.
    sheet.classList.add('cv-measuring-a4');
    let report;
    try {
      report = window.validateResumeLayout();
    } finally {
      sheet.classList.remove('cv-measuring-a4');
    }
    status.dataset.valid = String(report.valid);
    status.textContent = report.valid
      ? (spanish ? 'A4 · Contenido dentro de una página' : 'A4 · Content fits on one page')
      : (spanish
          ? `Revisar extensión. El contenido excede el área disponible (${report.overflowMm.toFixed(1)} mm). ${report.issues.join(', ')}`
          : `Review length. Content exceeds the available area (${report.overflowMm.toFixed(1)} mm). ${report.issues.join(', ')}`);
    return report.valid;
  };

  document.querySelector('[data-cv-print]').addEventListener('click', () => {
    if (updateStatus()) window.print();
  });
  document.querySelector('[data-cv-pdf]').addEventListener('click', event => {
    if (!updateStatus()) event.preventDefault();
  });

  new MutationObserver(updateStatus).observe(content, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  });
  window.addEventListener('resize', updateStatus);
  window.addEventListener('load', updateStatus);
  document.fonts.ready.then(updateStatus);
})();
