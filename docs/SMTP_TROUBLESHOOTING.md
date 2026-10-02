#### Solution si blocage SMTP par votre antivirus (ex: Avast)

Si la console affiche une erreur SSL/TLS lors de la connexion SMTP, par exemple : `self-signed certificate in certificate chain`

Il est possible que l'antivirus intercepte la connexion SMTP de Node.js afin d'analyser les e-mails sortants.

Avec certains antivirus, comme Avast, cette interception peut provoquer une erreur de certificat lors de la connexion à Gmail. Pour résoudre le problème sans désactiver toute la protection de l'antivirus :

- Allez dans les Paramètres de votre antivirus.

- Ouvrez la section Protection / Agents de sécurité.

- Accédez à Agent E-mail (scrollez en bas).

- Désactivez uniquement l'option Analyser les e-mails sortants (SMTP).

- Relancez le backend et vérifiez que la connexion SMTP fonctionne.

⚠️ Cette modification concerne uniquement l'environnement local de développement. Pensez à réactiver l'analyse des e-mails sortants lorsque vous n'en avez plus besoin.

❌ Il n'est pas recommandé de désactiver la vérification TLS de Node.js (NODE_TLS_REJECT_UNAUTHORIZED=0) ou rejectUnauthorized: false pour contourner ce problème.
