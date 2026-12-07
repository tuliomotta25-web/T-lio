/**
 * Autonomia dos Fornos — Estoque de Coque Verde de Petróleo (CVP)
 * Backend do Web App (Google Apps Script).
 *
 * As premissas ficam salvas nas Propriedades do Script, compartilhadas por
 * todos que acessam o link (na versão HTML original ficavam no localStorage
 * de cada navegador).
 */

var STATE_KEY = 'autCVP4';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Autonomia de Coque')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getData(key) {
  return PropertiesService.getScriptProperties().getProperty(key || STATE_KEY);
}

function setData(key, value) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    PropertiesService.getScriptProperties().setProperty(key || STATE_KEY, value);
  } finally {
    lock.releaseLock();
  }
  return new Date().toISOString();
}

/** Utilitário opcional: rode no editor para voltar aos valores iniciais. */
function resetData() {
  PropertiesService.getScriptProperties().deleteProperty(STATE_KEY);
}
