# Voltsystem - Site web

Site de Voltsystem, installateur d'alarmes et de vidéosurveillance (Marseille et alentours).

## Structure

```
index.html                         Accueil : alarme / vidéosurveillance / télésurveillance
alarme-video-surveillance/         Page détaillée sécurité
alarme-marseille/                  Page dédiée SEO local (« alarme Marseille », Daitem)
electricite/                       Électricité, domotique et bornes de recharge (une seule page)
styles.css, script.js              Styles et menu mobile
images/, assets/                   Photos et logos
sitemap.xml, robots.txt            SEO
```

## Test en local

```
python3 -m http.server 8000
```
puis http://localhost:8000

## Déploiement (GitHub Pages)

Settings > Pages > Deploy from a branch > main / (root).
