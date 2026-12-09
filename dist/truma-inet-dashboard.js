/* SPDX-License-Identifier: MIT */
(()=>{
// German source labels, followed by English, French, Spanish, Italian and Portuguese.
const messages = {
  "Auswahl fehlgeschlagen. Bitte erneut prüfen.": ["Selection failed. Check the current setting.", "La sélection a échoué. Vérifiez le réglage actuel.", "No se pudo aplicar la selección. Comprueba el ajuste actual.", "Selezione non riuscita. Controlla l’impostazione attuale.", "Não foi possível aplicar a seleção. Verifique a definição atual."],
  "Klimaanlage 1": ["Air conditioner 1", "Climatiseur 1", "Aire acondicionado 1", "Climatizzatore 1", "Ar condicionado 1"],
  "Klimaanlage 2": ["Air conditioner 2", "Climatiseur 2", "Aire acondicionado 2", "Climatizzatore 2", "Ar condicionado 2"],
  "Raumheizung": ["Space heating", "Chauffage", "Calefacción", "Riscaldamento", "Aquecimento"],
  "Warmwasser einstellen": ["Hot water settings", "Réglage de l’eau chaude", "Ajustar agua caliente", "Imposta acqua calda", "Ajustar água quente"],
  "Im Raum": ["Room temperature", "Température ambiante", "Temperatura ambiente", "Temperatura ambiente", "Temperatura ambiente"],
  "Wassertemperatur": ["Water temperature", "Température de l’eau", "Temperatura del agua", "Temperatura dell’acqua", "Temperatura da água"],
  "Gemessen": ["Measured", "Mesurée", "Medida", "Misurata", "Medida"],
  "Nicht verfügbar": ["Unavailable", "Indisponible", "No disponible", "Non disponibile", "Indisponível"],
  "Zieltemperatur": ["Target temperature", "Température de consigne", "Temperatura objetivo", "Temperatura desiderata", "Temperatura pretendida"],
  "Vorgemerkt · Heizung aus": ["Saved · heating off", "Enregistrée · chauffage arrêté", "Guardada · calefacción apagada", "Salvata · riscaldamento spento", "Guardada · aquecimento desligado"],
  "Bestätigt": ["Confirmed", "Confirmée", "Confirmada", "Confermata", "Confirmada"],
  "Warmwasserstufe": ["Hot water setting", "Niveau d’eau chaude", "Nivel de agua caliente", "Livello acqua calda", "Nível de água quente"],
  "Aus": ["Off", "Arrêt", "Apagado", "Spento", "Desligado"],
  "Niedrig": ["Low", "Bas", "Bajo", "Basso", "Baixo"],
  "Hoch": ["High", "Élevé", "Alto", "Alto", "Alto"],
  "Boost": ["Boost", "Boost", "Intensivo", "Boost", "Intensivo"],
  "Truma-Timer": ["Truma timer", "Programmateur Truma", "Temporizador Truma", "Timer Truma", "Temporizador Truma"],
  "Weiteren Timer vormerken": ["Add another timer", "Ajouter une programmation", "Añadir otro temporizador", "Aggiungi un altro timer", "Adicionar outro temporizador"],
  "Täglich wiederholen": ["Repeat daily", "Répéter chaque jour", "Repetir a diario", "Ripeti ogni giorno", "Repetir diariamente"],
  "Beginn": ["Start", "Début", "Inicio", "Inizio", "Início"],
  "Ende": ["End", "Fin", "Fin", "Fine", "Fim"],
  "Datum und Uhrzeit wählen": ["Choose date and time", "Choisir la date et l’heure", "Elegir fecha y hora", "Scegli data e ora", "Escolher data e hora"],
  "Raumtemperatur": ["Room temperature", "Température ambiante", "Temperatura ambiente", "Temperatura ambiente", "Temperatura ambiente"],
  "Gebläse": ["Fan", "Ventilation", "Ventilador", "Ventola", "Ventilação"],
  "Warmwasser": ["Hot water", "Eau chaude", "Agua caliente", "Acqua calda", "Água quente"],
  "Endzeit verwenden": ["Set an end time", "Définir une heure de fin", "Definir hora de fin", "Imposta un’ora di fine", "Definir hora de fim"],
  "Timer vormerken": ["Schedule timer", "Programmer", "Programar", "Programma timer", "Programar"],
  "Eingabe verwerfen": ["Discard", "Abandonner", "Descartar", "Scarta", "Descartar"],
  "Beginn wählen": ["Choose start", "Choisir le début", "Elegir inicio", "Scegli l’inizio", "Escolher início"],
  "Ende wählen": ["Choose end", "Choisir la fin", "Elegir fin", "Scegli la fine", "Escolher fim"],
  "1 · Datum": ["1 · Date", "1 · Date", "1 · Fecha", "1 · Data", "1 · Data"],
  "2 · Uhrzeit": ["2 · Time", "2 · Heure", "2 · Hora", "2 · Ora", "2 · Hora"],
  "Vorheriger Monat": ["Previous month", "Mois précédent", "Mes anterior", "Mese precedente", "Mês anterior"],
  "Nächster Monat": ["Next month", "Mois suivant", "Mes siguiente", "Mese successivo", "Mês seguinte"],
  "Heute": ["Today", "Aujourd’hui", "Hoy", "Oggi", "Hoje"],
  "Morgen": ["Tomorrow", "Demain", "Mañana", "Domani", "Amanhã"],
  "Stunde": ["Hour", "Heure", "Hora", "Ora", "Hora"],
  "Minute": ["Minute", "Minute", "Minuto", "Minuto", "Minuto"],
  "Stunde erhöhen": ["Increase hour", "Avancer d’une heure", "Aumentar hora", "Aumenta ora", "Aumentar hora"],
  "Stunde verringern": ["Decrease hour", "Reculer d’une heure", "Reducir hora", "Riduci ora", "Diminuir hora"],
  "Minute erhöhen": ["Increase minute", "Avancer d’une minute", "Aumentar minuto", "Aumenta minuto", "Aumentar minuto"],
  "Minute verringern": ["Decrease minute", "Reculer d’une minute", "Reducir minuto", "Riduci minuto", "Diminuir minuto"],
  "Stunde und Minute direkt eintippen oder mit + / − einstellen. Zeit am Wohnmobil:": ["Type the time or use + / −. Motorhome time zone:", "Saisissez l’heure ou utilisez + / −. Fuseau du camping-car :", "Introduce la hora o usa + / −. Zona del vehículo:", "Inserisci l’ora o usa + / −. Fuso del camper:", "Introduza a hora ou use + / −. Fuso da autocaravana:"],
  "Abbrechen": ["Cancel", "Annuler", "Cancelar", "Annulla", "Cancelar"],
  "Übernehmen": ["Apply", "Appliquer", "Aplicar", "Applica", "Aplicar"],
  "Bitte auswählen": ["Choose an option", "Choisir une option", "Selecciona una opción", "Scegli un’opzione", "Escolha uma opção"],
  "Niedrig · Eco": ["Low · Eco", "Bas · Eco", "Bajo · Eco", "Basso · Eco", "Baixo · Eco"],
  "Niedrig · 40 °C": ["Low · 40 °C", "Bas · 40 °C", "Bajo · 40 °C", "Basso · 40 °C", "Baixo · 40 °C"],
  "Hoch · 60 °C": ["High · 60 °C", "Élevé · 60 °C", "Alto · 60 °C", "Alto · 60 °C", "Alto · 60 °C"],
  "Bitte gültige Uhrzeit eingeben": ["Enter a valid time", "Saisissez une heure valide", "Introduce una hora válida", "Inserisci un’ora valida", "Introduza uma hora válida"],
  "Änderungen speichern": ["Save changes", "Enregistrer les modifications", "Guardar cambios", "Salva modifiche", "Guardar alterações"],
  "Bearbeitung abbrechen": ["Cancel editing", "Annuler la modification", "Cancelar edición", "Annulla modifica", "Cancelar edição"],
  "Erster Beginn · danach täglich": ["First start · then daily", "Premier démarrage · puis chaque jour", "Primer inicio · después a diario", "Primo avvio · poi ogni giorno", "Primeiro início · depois diariamente"],
  "Täglich": ["Daily", "Chaque jour", "Diario", "Ogni giorno", "Diário"],
  "Einmalig": ["Once", "Une fois", "Una vez", "Una volta", "Uma vez"],
  "Abgelöst": ["Superseded", "Remplacée", "Reemplazado", "Sostituito", "Substituído"],
  "Wird gespeichert": ["Saving", "Enregistrement", "Guardando", "Salvataggio", "A guardar"],
  "In HA vorgemerkt": ["Scheduled in HA", "Programmée dans HA", "Programado en HA", "Programmato in HA", "Programado no HA"],
  "Übertragung an Truma": ["Sending to Truma", "Transmission à Truma", "Enviando a Truma", "Invio a Truma", "A enviar para a Truma"],
  "Von Truma bestätigt": ["Confirmed by Truma", "Confirmée par Truma", "Confirmado por Truma", "Confermato da Truma", "Confirmado pela Truma"],
  "Vorzustand herstellen": ["Restoring previous settings", "Rétablissement des réglages précédents", "Restableciendo ajustes anteriores", "Ripristino impostazioni precedenti", "A repor definições anteriores"],
  "Täglich in HA vorgemerkt": ["Scheduled daily in HA", "Programmée chaque jour dans HA", "Programado a diario en HA", "Programmato ogni giorno in HA", "Programado diariamente no HA"],
  "Ausgeführt": ["Completed", "Terminée", "Completado", "Completato", "Concluído"],
  "Fehlgeschlagen": ["Failed", "Échec", "Fallido", "Non riuscito", "Falhou"],
  "Zuletzt von Truma bestätigt": ["Last confirmed by Truma", "Dernière confirmation par Truma", "Última confirmación de Truma", "Ultima conferma da Truma", "Última confirmação da Truma"],
  "Status unbekannt": ["Unknown status", "État inconnu", "Estado desconocido", "Stato sconosciuto", "Estado desconhecido"],
  "Nächster Beginn": ["Next start", "Prochain début", "Próximo inicio", "Prossimo avvio", "Próximo início"],
  "Heizung aus": ["Heating off", "Chauffage arrêté", "Calefacción apagada", "Riscaldamento spento", "Aquecimento desligado"],
  "Rückstellung entfällt": ["No restoration", "Pas de rétablissement", "Sin restauración", "Ripristino annullato", "Reposição cancelada"],
  "Vorzustand wiederherstellen": ["Restore previous settings", "Rétablir les réglages précédents", "Restaurar ajustes anteriores", "Ripristina impostazioni precedenti", "Repor definições anteriores"],
  "Ohne Endzeit · Einstellungen bleiben bestehen": ["No end time · settings stay active", "Sans heure de fin · réglages conservés", "Sin hora de fin · se mantienen los ajustes", "Senza fine · impostazioni mantenute", "Sem hora de fim · definições mantidas"],
  "Aus Liste entfernen": ["Remove from list", "Retirer de la liste", "Quitar de la lista", "Rimuovi dall’elenco", "Remover da lista"],
  "Timer entfernen": ["Remove timer", "Supprimer la programmation", "Eliminar temporizador", "Rimuovi timer", "Remover temporizador"],
  "Timer bearbeiten": ["Edit timer", "Modifier la programmation", "Editar temporizador", "Modifica timer", "Editar temporizador"],
  "Jetzt beenden": ["End now", "Terminer maintenant", "Finalizar ahora", "Termina ora", "Terminar agora"],
  "Uhrzeit": ["Time zone", "Fuseau horaire", "Zona horaria", "Fuso orario", "Fuso horário"],
  "Meldungen": ["Messages", "Messages", "Avisos", "Messaggi", "Mensagens"],
  "Als gesehen markieren": ["Mark as seen", "Marquer comme lu", "Marcar como visto", "Segna come letto", "Marcar como lida"],
  "Heizung neu starten": ["Restart heater", "Redémarrer le chauffage", "Reiniciar la calefacción", "Riavvia il riscaldamento", "Reiniciar o aquecimento"],
  "Verlauf": ["History", "Historique", "Historial", "Cronologia", "Histórico"],
  "Warnung": ["Warning", "Avertissement", "Advertencia", "Avviso", "Aviso"],
  "Störung": ["Fault", "Défaut", "Avería", "Guasto", "Avaria"],
  "Nicht bestätigt": ["Unconfirmed", "Non confirmé", "Sin confirmar", "Non confermato", "Sem confirmação"],
  "Unbekannte Meldung": ["Unknown message", "Message inconnu", "Aviso desconocido", "Messaggio sconosciuto", "Mensagem desconhecida"],
  "Meldung": ["Message", "Message", "Aviso", "Messaggio", "Mensagem"],
  "Zuletzt geprüft": ["Last checked", "Dernière vérification", "Última comprobación", "Ultima verifica", "Última verificação"],
  "Letzter bekannter Stand": ["Last known state", "Dernier état connu", "Último estado conocido", "Ultimo stato noto", "Último estado conhecido"],
  "seit": ["since", "depuis", "desde", "da", "desde"],
  "Gesehen": ["Seen", "Lu", "Visto", "Letto", "Lida"],
  "Neu": ["New", "Nouveau", "Nuevo", "Nuovo", "Nova"],
  "Noch nicht erneut geprüft": ["Not checked again yet", "Pas encore revérifié", "Pendiente de comprobación", "Non ancora riverificato", "Ainda por verificar"],
  "Aufgetreten": ["Reported", "Signalé", "Detectado", "Rilevato", "Detetada"],
  "Nicht mehr gemeldet": ["No longer reported", "Plus signalé", "Ya no se notifica", "Non più segnalato", "Já não é comunicada"],
  "Keine gemeldete Störung": ["No fault reported", "Aucun défaut signalé", "Sin averías notificadas", "Nessun guasto segnalato", "Sem avaria comunicada"],
  "Meldung vorhanden": ["Active message", "Message actif", "Aviso activo", "Messaggio attivo", "Mensagem ativa"],
  "Fehlerstatus unbekannt": ["Fault status unknown", "État des défauts inconnu", "Estado de avería desconocido", "Stato guasti sconosciuto", "Estado da avaria desconhecido"],
  "Fehlerstatus nicht erreichbar": ["Fault status unavailable", "État des défauts indisponible", "Estado de avería no disponible", "Stato guasti non disponibile", "Estado da avaria indisponível"],
  "Noch keine Meldungen erfasst.": ["No messages recorded yet.", "Aucun message enregistré.", "No hay avisos registrados.", "Nessun messaggio registrato.", "Sem mensagens registadas."],
  "Steuerbefehl": ["Control command", "Commande", "Orden de control", "Comando", "Comando"],
  "Heizung": ["Heater", "Chauffage", "Calefacción", "Riscaldamento", "Aquecimento"],
  "Bedienpanel": ["Control panel", "Panneau de commande", "Panel de control", "Pannello di comando", "Painel de controlo"],
  "Bridge einrichten": ["Set up bridge", "Configurer la passerelle", "Configurar el puente", "Configura il bridge", "Configurar a ponte"],
  "Timer einrichten": ["Set up scheduler", "Configurer le programmateur", "Configurar el programador", "Configura la programmazione", "Configurar o agendamento"],
  "Für Zeitpläne brauchst du die Truma iNet Bridge sowie die Timer-Helfer, das Skript und die Automation.": ["Schedules require the bridge, timer helpers, script and automation.", "La programmation nécessite la passerelle, les assistants, le script et l’automatisation.", "Los horarios requieren el puente, los ayudantes, el script y la automatización.", "Servono il bridge, gli aiutanti timer, lo script e l’automazione.", "Os horários exigem a ponte, os auxiliares, o script e a automação."],
  "Für diese Karte brauchst du eine klassische iNet-Box und die per MQTT eingerichtete Truma iNet Bridge. Prüfe auch die Entitäts-ID der Karte.": ["Requires a classic iNet Box and a bridge configured with MQTT. Check the card’s entity ID.", "Une iNet Box classique et une passerelle MQTT sont requises. Vérifiez l’identifiant de l’entité.", "Se necesitan una iNet Box clásica y un puente MQTT. Comprueba el ID de entidad.", "Servono una iNet Box classica e un bridge MQTT. Verifica l’ID entità.", "Requer uma iNet Box clássica e uma ponte MQTT. Verifique o ID da entidade."],
  "Bedienelemente konnten nicht geladen werden. Bitte das Dashboard neu laden.": ["Controls could not load. Reload the dashboard.", "Commandes indisponibles. Rechargez le tableau de bord.", "No se cargaron los controles. Recarga el panel.", "Comandi non caricati. Ricarica la dashboard.", "Não foi possível carregar os controlos. Recarregue o painel."],
  "Timer bearbeiten. Bis zum Speichern gilt der bisherige Zeitplan.": ["Editing. The old schedule applies until you save.", "Modification en cours. L’ancienne programmation reste active jusqu’à l’enregistrement.", "El horario anterior sigue activo hasta guardar.", "Il programma precedente rimane attivo fino al salvataggio.", "O horário anterior mantém-se até guardar."],
  "In Home Assistant vorgemerkt. Übertragung an Truma erfolgt zur Startzeit.": ["Scheduled in HA. Settings are sent at the start time.", "Programmée dans HA. Envoi à Truma à l’heure de début.", "Programado en HA. Se enviará a Truma al inicio.", "Programmato in HA. Invio a Truma all’avvio.", "Programado no HA. Envio para a Truma à hora de início."],
  "Zeitplan entfernt.": ["Schedule removed.", "Programmation supprimée.", "Horario eliminado.", "Programmazione rimossa.", "Horário removido."],
  "Ende von Truma bestätigt.": ["End confirmed by Truma.", "Fin confirmée par Truma.", "Fin confirmado por Truma.", "Fine confermata da Truma.", "Fim confirmado pela Truma."],
  "Nach drei Versuchen nicht vollständig bestätigt. Teiländerungen möglich.": ["Not fully confirmed after three attempts. Some changes may have taken effect.", "Confirmation incomplète après trois essais. Certains réglages ont pu changer.", "Sin confirmación completa tras tres intentos. Puede haber cambios parciales.", "Conferma incompleta dopo tre tentativi. Possibili modifiche parziali.", "Confirmação incompleta após três tentativas. Pode haver alterações parciais."],
  "Start verpasst; nicht nachgeholt.": ["Missed start. No delayed start.", "Début manqué. Aucun démarrage différé.", "Inicio perdido. No se iniciará con retraso.", "Avvio mancato. Nessun avvio ritardato.", "Início perdido. Não haverá arranque tardio."],
  "Ausführung unterbrochen; tatsächliche Werte prüfen.": ["Interrupted. Check actual settings.", "Exécution interrompue. Vérifiez les réglages réels.", "Ejecución interrumpida. Comprueba los ajustes reales.", "Esecuzione interrotta. Verifica le impostazioni effettive.", "Execução interrompida. Verifique as definições atuais."],
  "Verbindung oder Betriebswerte fehlen oder eine andere Steuerung ist aktiv.": ["Connection or settings unavailable, or another control is active.", "Connexion ou réglages indisponibles, ou autre commande active.", "Faltan conexión o ajustes, u otro control está activo.", "Connessione o dati assenti, oppure altro controllo attivo.", "Ligação ou dados indisponíveis, ou outro controlo ativo."],
  "Vorzustand nicht vollständig bekannt.": ["Previous settings are incomplete.", "Réglages précédents incomplets.", "Ajustes anteriores incompletos.", "Impostazioni precedenti incomplete.", "Definições anteriores incompletas."],
  "Ende zu lange überschritten.": ["End time too far in the past.", "Heure de fin dépassée depuis trop longtemps.", "La hora de fin pasó hace demasiado tiempo.", "Ora di fine trascorsa da troppo tempo.", "A hora de fim passou há demasiado tempo."],
  "Ortszeit existiert wegen Zeitumstellung nicht.": ["Local time does not exist due to a clock change.", "Heure locale inexistante à cause du changement d’heure.", "La hora local no existe por el cambio horario.", "Ora locale inesistente per il cambio d’ora.", "A hora local não existe devido à mudança de hora."],
  "Durch späteren Timer abgelöst; ältere End-Rückstellung entfällt.": ["A later timer took over. Earlier settings will not be restored.", "Une programmation ultérieure a pris le relais. Les anciens réglages ne seront pas rétablis.", "Un temporizador posterior tomó el control. No se restaurarán los ajustes anteriores.", "È subentrato un timer successivo. Nessun ripristino del precedente.", "Um temporizador posterior assumiu o controlo. Não serão repostas as definições anteriores."],
  "Bitte HA-Meldung prüfen.": ["Check the HA notification.", "Consultez la notification HA.", "Consulta el aviso de HA.", "Controlla la notifica HA.", "Consulte a notificação do HA."],
  "Letzte Ausführung von Truma bestätigt. Der nächste Start ist in HA vorgemerkt.": ["Last run confirmed. Next start scheduled in HA.", "Dernière exécution confirmée. Prochain début programmé dans HA.", "Última ejecución confirmada. Próximo inicio programado en HA.", "Ultima esecuzione confermata. Prossimo avvio programmato in HA.", "Última execução confirmada. Próximo início programado no HA."],
  "Noch nicht an Truma übertragen. Home Assistant führt den nächsten Start aus.": ["Not yet sent to Truma. HA will run the next start.", "Pas encore envoyée à Truma. HA exécutera le prochain démarrage.", "Aún no enviado a Truma. HA realizará el próximo inicio.", "Non ancora inviato a Truma. HA eseguirà il prossimo avvio.", "Ainda não enviado para a Truma. O HA fará o próximo arranque."],
  "Startwerte von Truma bestätigt. Vorzustand für das Ende gesichert.": ["Start confirmed. Previous settings saved for restoration at the end.", "Démarrage confirmé. Réglages précédents sauvegardés pour la fin.", "Inicio confirmado. Ajustes anteriores guardados para el final.", "Avvio confermato. Impostazioni precedenti salvate per il ripristino finale.", "Início confirmado. Definições anteriores guardadas para o fim."],
  "Vorherige Einstellungen bestätigt; Zeitfenster beendet.": ["Previous settings confirmed. Schedule ended.", "Réglages précédents confirmés. Programmation terminée.", "Ajustes anteriores confirmados. Horario finalizado.", "Impostazioni precedenti confermate. Programma terminato.", "Definições anteriores confirmadas. Horário terminado."],
  "Startwerte von Truma bestätigt.": ["Start settings confirmed by Truma.", "Réglages de départ confirmés par Truma.", "Truma confirmó los ajustes iniciales.", "Impostazioni iniziali confermate da Truma.", "Definições iniciais confirmadas pela Truma."],
  "Rückmeldung der Box wird geprüft.": ["Checking box response.", "Vérification de la réponse du boîtier.", "Comprobando la respuesta de la unidad.", "Verifica della risposta della centralina.", "A verificar a resposta da unidade."],
  "Am Ende werden die unmittelbar vor dem Start gelesenen Einstellungen wiederhergestellt.": ["At the end HA restores the settings read just before the start.", "À la fin, HA rétablit les réglages lus juste avant le début.", "Al finalizar, HA restaura los ajustes leídos justo antes del inicio.", "Alla fine HA ripristina le impostazioni lette prima dell’avvio.", "No fim, o HA repõe as definições lidas imediatamente antes do início."],
  "Ohne Endzeit bleiben die neuen Einstellungen bestehen.": ["Without an end time the new settings stay active.", "Sans heure de fin, les nouveaux réglages restent actifs.", "Sin hora de fin se conservan los ajustes nuevos.", "Senza un’ora di fine le nuove impostazioni restano attive.", "Sem hora de fim, as novas definições mantêm-se."],
  "HA und die Verbindung zur Box müssen zur Ausführung verfügbar sein.": ["HA and the connection to the box must be available at execution time.", "HA et la connexion au boîtier doivent être disponibles à l’exécution.", "HA y la conexión deben estar disponibles al ejecutarse.", "HA e la connessione devono essere disponibili al momento dell’esecuzione.", "O HA e a ligação à unidade têm de estar disponíveis durante a execução."],
  "Die Timersteuerung ist noch nicht bereit.": ["Scheduler not ready.", "Programmateur indisponible.", "El programador no está listo.", "Programmazione non pronta.", "O agendador ainda não está pronto."],
  "Alle acht Timerplätze sind belegt. Zum Vormerken zuerst einen Timer entfernen.": ["All eight slots are in use. Remove a timer first.", "Les huit emplacements sont occupés. Supprimez d’abord une programmation.", "Se usan los ocho espacios. Elimina primero un temporizador.", "Tutti gli otto posti sono occupati. Rimuovi prima un timer.", "Os oito lugares estão ocupados. Remova primeiro um temporizador."],
  "Alle Felder ausfüllen und den Timer gemeinsam vormerken.": ["Complete the form, then save the timer.", "Remplissez le formulaire puis enregistrez la programmation.", "Completa el formulario y guarda el temporizador.", "Completa il modulo e salva il timer.", "Preencha o formulário e guarde o temporizador."],
  "Bei Heizung aus Gebläse Aus wählen; sonst Niedrig oder Hoch.": ["With heating off, select fan off. Otherwise choose low or high.", "Chauffage arrêté : arrêtez aussi la ventilation. Sinon choisissez bas ou élevé.", "Con la calefacción apagada, apaga el ventilador. Si está encendida, elige bajo o alto.", "A riscaldamento spento, spegni la ventola. Altrimenti scegli basso o alto.", "Com o aquecimento desligado, desligue a ventilação. Caso contrário escolha baixo ou alto."],
  "Überschneidung mit folgenden Timern:": ["Overlaps with these timers:", "Chevauchement avec ces programmations :", "Coincide con estos temporizadores:", "Sovrapposizione con questi timer:", "Sobreposição com estes temporizadores:"],
  "Der jeweils später startende Timer überschreibt die Einstellungen des früheren. Die End-Rückstellung des früheren entfällt. Bei gleichem Beginn hat der zuletzt gespeicherte Timer Vorrang.": ["The later start takes over and cancels the earlier restoration. For equal start times, the last saved timer wins.", "Le démarrage le plus tardif prend le relais et annule le rétablissement précédent. À heure égale, la dernière programmation enregistrée est prioritaire.", "El inicio posterior toma el control y cancela la restauración anterior. Si coinciden, prevalece el último guardado.", "L’avvio successivo prende il controllo e annulla il ripristino precedente. A parità di inizio prevale l’ultimo salvato.", "O início posterior assume o controlo e cancela a reposição anterior. Em caso de empate prevalece o último guardado."],
  "Diesen Timer trotzdem vormerken?": ["Schedule this timer anyway?", "Enregistrer cette programmation malgré tout ?", "¿Programar de todos modos?", "Programmare comunque questo timer?", "Programar mesmo assim?"],
  "Timer wird in HA gespeichert …": ["Saving timer in HA …", "Enregistrement dans HA…", "Guardando en HA…", "Salvataggio in HA…", "A guardar no HA…"],
  "Vorzustand wird wiederhergestellt …": ["Restoring previous settings …", "Rétablissement des réglages…", "Restaurando ajustes…", "Ripristino impostazioni…", "A repor definições…"],
  "Timer wird entfernt …": ["Removing timer …", "Suppression en cours…", "Eliminando temporizador…", "Rimozione timer…", "A remover temporizador…"],
  "Keine abschließende Rückmeldung. Bitte den Auftragsstatus prüfen.": ["No final confirmation. Check the timer status.", "Pas de confirmation finale. Vérifiez l’état de la programmation.", "Sin confirmación final. Comprueba el estado del temporizador.", "Nessuna conferma finale. Verifica lo stato del timer.", "Sem confirmação final. Verifique o estado do temporizador."],
  "Auftrag fehlgeschlagen.": ["Request failed.", "Échec de la demande.", "La solicitud falló.", "Richiesta non riuscita.", "O pedido falhou."],
  "Gesehen angefordert · kein Gerätefehler wird zurückgesetzt.": ["Mark as seen requested. This does not reset appliance faults.", "Marquage comme lu demandé. Aucun défaut de l’appareil n’est réinitialisé.", "Se solicitó marcar como visto. No se restablecen averías.", "Richiesto di segnare come letto. I guasti non vengono azzerati.", "Foi pedido marcar como lida. Não são repostas avarias."],
  "Bestätigung fehlgeschlagen. Bitte erneut prüfen.": ["Acknowledgement failed. Check again.", "Échec de la confirmation. Vérifiez à nouveau.", "Error al confirmar. Comprueba de nuevo.", "Conferma non riuscita. Verifica di nuovo.", "A confirmação falhou. Verifique novamente."],
  "Ist die Ursache behoben und darf die Heizung wieder anlaufen? Raumheizung und Warmwasser werden einmal ausgeschaltet und nach drei Minuten auf die bisherigen Werte gestellt. Ein Fehlerreset ist nicht garantiert.": ["Is the cause resolved and may heating restart? Heating and hot water will switch off once and return to their previous settings after three minutes. The fault may persist.", "La cause est-elle résolue et le chauffage peut-il redémarrer ? Le chauffage et l’eau chaude seront arrêtés puis rétablis après trois minutes. Le défaut peut persister.", "¿Está resuelta la causa y se puede reiniciar? La calefacción y el agua caliente se apagarán y volverán a sus ajustes tras tres minutos. La avería puede persistir.", "La causa è risolta e il riscaldamento può ripartire? Riscaldamento e acqua calda verranno spenti e ripristinati dopo tre minuti. Il guasto può persistere.", "A causa foi resolvida e o aquecimento pode voltar a arrancar? O aquecimento e a água quente serão desligados e repostos após três minutos. A avaria pode persistir."],
  "Neustart läuft · Rückmeldungen werden geprüft …": ["Restarting. Checking responses …", "Redémarrage. Vérification des réponses…", "Reiniciando. Comprobando respuestas…", "Riavvio. Verifica delle risposte…", "A reiniciar. A verificar respostas…"],
  "Ablauf beendet. Das Prüfergebnis steht in den Home-Assistant-Benachrichtigungen.": ["Finished. See the HA notifications for the result.", "Terminé. Consultez le résultat dans les notifications HA.", "Finalizado. Consulta el resultado en las notificaciones de HA.", "Terminato. Vedi il risultato nelle notifiche HA.", "Concluído. Consulte o resultado nas notificações do HA."],
  "Neustart nicht erfolgreich bestätigt. Meldungen und Benachrichtigungen prüfen; es folgt kein automatischer weiterer Versuch.": ["Restart not confirmed. Check messages and notifications. No automatic retry.", "Redémarrage non confirmé. Vérifiez messages et notifications. Aucun nouvel essai automatique.", "Reinicio sin confirmar. Revisa avisos y notificaciones. No se reintentará automáticamente.", "Riavvio non confermato. Controlla messaggi e notifiche. Nessun nuovo tentativo automatico.", "Reinício sem confirmação. Verifique mensagens e notificações. Não haverá nova tentativa automática."],
  "Ursache zuerst beheben. „Gesehen“ bestätigt nur die Meldung. Ein Neustart schaltet aus und wieder ein; er garantiert keinen Fehlerreset.": ["Resolve the cause first. Marking as seen acknowledges the message. Restart cycles power settings and may leave the fault active.", "Corrigez d’abord la cause. Marquer comme lu confirme le message. Le redémarrage arrête puis relance le chauffage et peut laisser le défaut actif.", "Resuelve primero la causa. Marcar como visto confirma el aviso. Reiniciar apaga y vuelve a encender, y la avería puede seguir activa.", "Risolvi prima la causa. Segnare come letto conferma il messaggio. Il riavvio spegne e riaccende e il guasto può restare attivo.", "Resolva primeiro a causa. Marcar como lida confirma a mensagem. Reiniciar desliga e volta a ligar, e a avaria pode persistir."],
  "Neustart läuft …": ["Restarting …", "Redémarrage…", "Reiniciando…", "Riavvio…", "A reiniciar…"],
  "Truma iNet Dashboard · Heizung und Warmwasser": ["Truma iNet Dashboard · Heating and hot water", "Truma iNet Dashboard · Chauffage et eau chaude", "Truma iNet Dashboard · Calefacción y agua caliente", "Truma iNet Dashboard · Riscaldamento e acqua calda", "Truma iNet Dashboard · Aquecimento e água quente"],
  "Benötigt die Truma iNet Bridge, MQTT und eine klassische iNet-Box.": ["Requires the Truma iNet Bridge, MQTT and a classic iNet Box.", "Nécessite la Truma iNet Bridge, MQTT et une iNet Box classique.", "Requiere Truma iNet Bridge, MQTT y una iNet Box clásica.", "Richiede Truma iNet Bridge, MQTT e una iNet Box classica.", "Requer a Truma iNet Bridge, MQTT e uma iNet Box clássica."],
  "Truma Meldungen": ["Truma alerts", "Alertes Truma", "Avisos Truma", "Avvisi Truma", "Alertas Truma"],
  "Meldungen von der Truma iNet Bridge. Erfordert Bridge und MQTT.": ["Alerts from the Truma iNet Bridge. Requires the bridge and MQTT.", "Alertes de la Truma iNet Bridge. Nécessite la passerelle et MQTT.", "Avisos de Truma iNet Bridge. Requiere el puente y MQTT.", "Avvisi di Truma iNet Bridge. Richiede il bridge e MQTT.", "Alertas da Truma iNet Bridge. Requer a ponte e MQTT."],
  "Benötigt die Truma iNet Bridge und die HA-Timer-Helfer, das Skript und die Automation.": ["Requires the Truma iNet Bridge, HA timer helpers, script and automation.", "Nécessite la passerelle Truma iNet, les entrées du minuteur, le script et l’automatisation HA.", "Requiere el puente Truma iNet, los ayudantes del temporizador, el script y la automatización de HA.", "Richiede il bridge Truma iNet, gli aiutanti del timer, lo script e l’automazione HA.", "Requer a ponte Truma iNet, os auxiliares do temporizador, o script e a automação do HA."],
  "entity und kind sind erforderlich": ["entity and kind are required", "Les champs entity et kind sont obligatoires", "Se requieren entity y kind", "Sono richiesti entity e kind", "Os campos entity e kind são obrigatórios"]
};
const supportedLanguages = ['en', 'fr', 'es', 'it', 'pt'];
function uiLocale(hass) {
  const requested = hass?.language || hass?.locale?.language || hass?.config?.language || document.documentElement.lang || navigator.language || 'en';
  try {
    const locale = new Intl.Locale(requested.replace(/_/g, '-'));
    if (locale.language === 'de' || supportedLanguages.includes(locale.language)) return locale.toString();
  } catch {}
  return 'en';
}
function translate(text, locale) {
  const index = supportedLanguages.indexOf(locale.split('-')[0]);
  return index < 0 ? text : Object.hasOwn(messages, text) ? messages[text][index] : text;
}

class LocalizedCard extends HTMLElement {
  get locale() { return uiLocale(this._hass); }
  tr(text) { return translate(text, this.locale); }
  updateLabels() {
    const locale = this.locale;
    if (this._labelsLocale === locale) return;
    this._labelsLocale = locale;
    this.lang = locale;
    for (const link of this.shadowRoot.querySelectorAll('[data-bridge-guide]')) {
      link.href = locale.startsWith('de') ? bridgeSetupUrl : bridgeSetupUrl.replace('README.de.md','README.md');
    }
    for (const node of this.shadowRoot.querySelectorAll('[data-caption]')) {
      node.textContent = this.tr(node.dataset.caption);
    }
    for (const node of this.shadowRoot.querySelectorAll('[data-aria]')) {
      node.setAttribute('aria-label', this.tr(node.dataset.aria));
    }
  }
}
/* SPDX-License-Identifier: MIT */
// Labeled measurements around Home Assistant's native tile controls.
const bridgeSetupUrl = 'https://github.com/Lorilonlon/truma-home-assistant-bridge/blob/main/README.de.md';
const timerSetupUrl = 'https://github.com/Lorilonlon/truma-home-assistant-bridge/blob/main/dashboard/TIMER.md';

function setupNotice(timer = false) {
  const text = timer
    ? 'Für Zeitpläne brauchst du die Truma iNet Bridge sowie die Timer-Helfer, das Skript und die Automation.'
    : 'Für diese Karte brauchst du eine klassische iNet-Box und die per MQTT eingerichtete Truma iNet Bridge. Prüfe auch die Entitäts-ID der Karte.';
  return `<p id="setup-notice" hidden style="padding:0 16px"><strong data-caption="${text}">${text}</strong> <a data-bridge-guide href="${bridgeSetupUrl}" target="_blank" rel="noopener"><span data-caption="Bridge einrichten">Bridge einrichten</span></a>${timer ? ` · <a href="${timerSetupUrl}" target="_blank" rel="noopener"><span data-caption="Timer einrichten">Timer einrichten</span></a>` : ''}</p>`;
}

const temperatureSensors = {
  climate: ['sensor.truma_inet_current_temperature', 'sensor.truma_inet_raumtemperatur'],
  water: ['sensor.truma_inet_water_temperature', 'sensor.truma_inet_wassertemperatur']
};

function measuredTemperature(states, config) {
  const defaults = temperatureSensors[config.kind];
  const preferred = config.temperature_entity;
  let candidates = defaults;
  if (preferred) {
    candidates = defaults.includes(preferred)
      ? [preferred, ...defaults.filter(id => id !== preferred)]
      : [preferred];
  }
  for (const id of candidates) {
    const sensor = states[id];
    const raw = sensor?.state;
    if (typeof raw === 'string' && raw.trim() !== '' && Number.isFinite(Number(raw))) {
      return sensor;
    }
  }
}

class CamperInetCard extends LocalizedCard {
  static getStubConfig() { return {kind:'climate',entity:'climate.truma_inet_heizung'}; }
  constructor() { super(); this.attachShadow({mode: 'open'}); this._revision = 0; }
  setConfig(config) {
    if (!config.entity || !['climate', 'water'].includes(config.kind)) throw new Error(this.tr('entity und kind sind erforderlich'));
    this._config = config;
    this._revision++;
    this._labelsLocale = undefined;
    this.shadowRoot.innerHTML = `<style>
      :host {display:block} ha-card {overflow:hidden}
      .native {--ha-card-border-width:0;--ha-card-box-shadow:none;--ha-card-background:transparent;--ha-card-border-radius:0px}
      .readings {display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 16px}
      .reading {min-width:0;padding:12px;border-radius:12px;background:var(--secondary-background-color)}
      .label,.note {color:var(--secondary-text-color);font-size:12px;line-height:1.5}
      .value {font-size:24px;font-weight:600;line-height:1.4;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      .error {padding:12px 16px;color:var(--error-color)}
      .mode {margin:0 16px 12px;width:calc(100% - 32px);font:inherit;padding:10px;border:0;border-radius:10px;color:var(--primary-text-color);background:var(--secondary-background-color)}
    </style><ha-card>${setupNotice()}<div class="native"></div><select class="mode" hidden></select><div class="error" role="status" hidden data-caption="Auswahl fehlgeschlagen. Bitte erneut prüfen."></div><div class="readings">
      <div class="reading"><div class="label" id="label-a"></div><div class="value" id="value-a"></div><div class="note" id="note-a"></div></div>
      <div class="reading"><div class="label" id="label-b"></div><div class="value" id="value-b"></div><div class="note" id="note-b"></div></div>
    </div></ha-card>`;
    this._modeOptions = undefined;
    this.shadowRoot.querySelector('.mode').onchange = event => this._changeMode(event.target);
    this._tile = undefined;
    this._createTile(this._revision);
    this._render();
  }
  async _createTile(revision) {
    try {
      const helpers = await window.loadCardHelpers();
      if (revision !== this._revision) return;
      const c = this._config;
      this._tile = helpers.createCardElement({type:'tile', entity:c.entity,
        name:c.name || (c.kind === 'climate' ? this.tr('Raumheizung') : this.tr('Warmwasser einstellen')),
        hide_state:true, features_position:'bottom',
        features:c.kind === 'climate' ? [
          {type:'target-temperature'}, {type:'climate-hvac-modes',hvac_modes:['heat','off']}
        ] : []});
      if (this._hass) this._tile.hass = this._hass;
      this.shadowRoot.querySelector('.native').replaceChildren(this._tile);
    } catch (error) {
      if (revision !== this._revision) return;
      const note = document.createElement('div'); note.className='error';
      note.textContent=this.tr('Bedienelemente konnten nicht geladen werden. Bitte das Dashboard neu laden.');
      this.shadowRoot.querySelector('.native').replaceChildren(note);
    }
  }
  // The bridge expects its original MQTT option strings regardless of the UI language.
  _renderMode(state, available) {
    const fan = this._config.kind === 'climate';
    const select = this.shadowRoot.querySelector('.mode');
    const options = fan ? state?.attributes?.fan_modes : state?.attributes?.options;
    select.hidden = !available || !Array.isArray(options) || !options.length;
    if (select.hidden) return;
    const signature = JSON.stringify([this.locale, options]);
    if (this._modeOptions !== signature) {
      this._modeOptions = signature;
      select.setAttribute('aria-label', this.tr(fan ? 'Gebläse' : 'Warmwasserstufe'));
      select.replaceChildren(...options.map(value =>
        new Option(this.tr(fan && value === 'High' ? 'Hoch' : value), value)));
    }
    select.value = fan ? state.attributes.fan_mode : state.state;
    select.disabled = Boolean(this._changingMode);
  }
  async _changeMode(select) {
    const entity_id = this._config.entity;
    const state = this._hass.states[entity_id];
    const value = select.value;
    const fan = this._config.kind === 'climate';
    const options = fan ? state?.attributes?.fan_modes : state?.attributes?.options;
    if (this._changingMode || !options?.includes(value) || ['unknown','unavailable'].includes(state.state)) return;
    this._changingMode = true;
    select.disabled = true;
    const error = this.shadowRoot.querySelector('[role="status"]');
    error.hidden = true;
    try {
      if (fan) await this._hass.callService('climate', 'set_fan_mode', {entity_id, fan_mode: value});
      else await this._hass.callService('select', 'select_option', {entity_id, option: value});
    } catch {
      error.hidden = false;
    } finally {
      this._changingMode = false;
      this._render();
    }
  }
  set hass(hass) { const previous=this.locale; this._hass=hass; if(previous!==this.locale && this._config)this._createTile(++this._revision); if(this._tile) this._tile.hass=hass; this._render(); }
  _render() {
    if (!this._config || !this._hass) return;
    this.updateLabels();
    const c=this._config, state=this._hass.states[c.entity];
    this.shadowRoot.getElementById('setup-notice').hidden = Boolean(state);
    const available = state && !['unavailable','unknown'].includes(state.state);
    this._renderMode(state, available);
    const measured = measuredTemperature(this._hass.states, c);
    const format=(v,unit='°C') => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v))
      ? new Intl.NumberFormat(this.locale,{maximumFractionDigits:1}).format(Number(v))+' '+unit : '—';
    const set=(id,value)=>{this.shadowRoot.getElementById(id).textContent=value;};
    set('label-a',c.kind==='climate'?this.tr('Im Raum'):this.tr('Wassertemperatur'));
    set('value-a',format(measured?.state, measured?.attributes?.unit_of_measurement || '°C'));
    set('note-a',measured ? this.tr('Gemessen') : this.tr('Nicht verfügbar'));
    if(c.kind==='climate') {
      set('label-b',this.tr('Zieltemperatur')); set('value-b',format(available?state.attributes.temperature:null,this._hass.config?.unit_system?.temperature || '°C'));
      set('note-b',!available?this.tr('Nicht verfügbar'):state.state==='off'?this.tr('Vorgemerkt · Heizung aus'):this.tr('Bestätigt'));
    } else {
      set('label-b',this.tr('Warmwasserstufe')); set('value-b',available?this.tr(state.state):'—');
      set('note-b',available?this.tr('Bestätigt'):this.tr('Nicht verfügbar'));
    }
  }
  getCardSize() { return this._config?.kind==='climate'?5:3; }
  getGridOptions() { return {columns:12,min_columns:6,min_rows:3}; }
}
if (!customElements.get('camper-inet-card')) customElements.define('camper-inet-card',CamperInetCard);
window.customCards=window.customCards||[];
if (!window.customCards.some(card => card.type === 'camper-inet-card')) window.customCards.push({type:'camper-inet-card',get name(){return translate('Truma iNet Dashboard · Heizung und Warmwasser', uiLocale(document.querySelector('home-assistant')?.hass));},get description(){return translate('Benötigt die Truma iNet Bridge, MQTT und eine klassische iNet-Box.', uiLocale(document.querySelector('home-assistant')?.hass));}});

// Persistent HA queue, draft-only inputs, explicit overlap consent.
class CamperInetTimerCard extends LocalizedCard {
  constructor(){super();this.attachShadow({mode:'open'});this._editingSlot=undefined;}
  setConfig(config){
    const ids=Array.from({length:8},(_,i)=>'input_text.truma_timer_auftrag'+(i?'_'+(i+1):''));
    this._config={job_entities:ids,owner_entity:'input_text.truma_timer_aktuell',script_entity:'script.truma_timer_verwalten',automation_entity:'automation.truma_timer_zeitplan',...config};
    this._labelsLocale = undefined;
    this.shadowRoot.innerHTML=`<style>
      :host{display:block}ha-card{display:block;padding:20px;border:1px solid var(--divider-color,#c8d1da)}
      h2{font-size:20px;margin:0 0 16px}.jobs{display:grid;gap:12px}.job{padding:14px;border:1px solid var(--divider-color,#c8d1da);border-radius:12px;transition:background .2s}
      .job.confirmed{background:color-mix(in srgb,var(--success-color,#388e3c) 28%,var(--ha-card-background,var(--card-background-color,#fff)));border-color:var(--success-color,#388e3c)}
      .job.failed{border-color:var(--error-color,#db4437)}.head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.badge{font-size:12px;background:var(--secondary-background-color,#eef2f5);padding:5px 9px;border-radius:14px}
      .summary{font-size:14px;line-height:1.6;white-space:pre-line;margin-top:9px}.detail,.note,#message{font-size:13px;line-height:1.5;color:var(--secondary-text-color,#54616c);margin-top:10px}
      .grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin:18px 0}.wide{grid-column:1/-1}
      label{display:flex;flex-direction:column;gap:7px;font-size:13px;color:var(--secondary-text-color,#54616c)}
      input,select{box-sizing:border-box;width:100%;min-width:0;border:1px solid var(--divider-color,#c8d1da);border-radius:10px;padding:11px;font:inherit;font-size:16px;color:var(--primary-text-color,#19232e);background:var(--card-background-color,#fff)}
      .toggle{flex-direction:row;align-items:center;justify-content:space-between;min-height:34px;color:var(--primary-text-color,#19232e);font-size:14px}
      input[type=checkbox]{appearance:none;width:42px;height:24px;padding:3px;border:0;border-radius:14px;background:var(--disabled-color,#71808c);cursor:pointer}input[type=checkbox]::before{content:'';display:block;width:18px;height:18px;border-radius:50%;background:white;transition:transform .2s}input[type=checkbox]:checked{background:var(--primary-color,#1976d2)}input[type=checkbox]:checked::before{transform:translateX(18px)}
      button{font:inherit;border:0;border-radius:10px;padding:11px 14px;cursor:pointer;background:var(--primary-color,#1976d2);color:var(--text-primary-color,#fff)}button.secondary{background:var(--secondary-background-color,#eef2f5);color:var(--primary-text-color,#19232e)}
      .actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.job button{font-size:13px;padding:8px 10px}.error{color:var(--error-color,#b71c1c)!important}:disabled{opacity:.55;cursor:default}[hidden]{display:none!important}
      @media(max-width:360px){ha-card{padding:14px}.grid{gap:10px}}
      .date-button{text-align:left;min-height:52px;font-size:16px}
      dialog{box-sizing:border-box;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;border:1px solid var(--divider-color,#c8d1da);border-radius:20px;padding:22px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#19232e);box-shadow:0 16px 64px #0006}
      dialog::backdrop{background:#0008}dialog h2{margin-bottom:6px}dialog button{min-height:44px}dialog .picker-tabs{display:flex;gap:8px;margin:16px 0}dialog .picker-tabs button{flex:1}
      .month-nav{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.calendar button{padding:0;min-height:44px;background:transparent;color:inherit}.calendar button[aria-pressed=true]{background:var(--primary-color,#1976d2);color:white}.calendar .weekday{text-align:center;font-size:12px;padding:8px 0;color:var(--secondary-text-color,#54616c)}
      .time-controls{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:20px 0}.time-controls label{align-items:center}.time-controls input{font-size:32px;font-weight:600;text-align:center}.time-controls button{width:100%;font-size:24px}.picker-summary{font-size:16px;line-height:1.5;min-height:48px}.picker-footer{display:flex;justify-content:flex-end;gap:8px;margin-top:20px;flex-wrap:wrap}
    </style><ha-card><h2><span data-caption="Truma-Timer">Truma-Timer</span></h2>${setupNotice(true)}<div id="jobs" class="jobs"></div>
    <div class="actions"><button id="add" class="secondary"><span data-caption="Weiteren Timer vormerken">Weiteren Timer vormerken</span></button></div>
    <form><div class="grid">
      <label class="wide toggle"><span data-caption="Täglich wiederholen">Täglich wiederholen</span><input id="daily" type="checkbox" role="switch" aria-label="Täglich wiederholen" data-aria="Täglich wiederholen"></label>
      <label class="wide"><span id="start-label"><span data-caption="Beginn">Beginn</span></span><input id="start" type="hidden"><button id="pick-start" type="button" class="secondary date-button" aria-haspopup="dialog"><span data-caption="Datum und Uhrzeit wählen">Datum und Uhrzeit wählen</span></button></label>
      <label><span data-caption="Raumtemperatur">Raumtemperatur</span><select id="temperature" required aria-label="Raumtemperatur" data-aria="Raumtemperatur"></select></label>
      <label><span data-caption="Gebläse">Gebläse</span><select id="fan" required aria-label="Gebläse" data-aria="Gebläse"></select></label>
      <label class="wide"><span data-caption="Warmwasser">Warmwasser</span><select id="water" required aria-label="Warmwasser" data-aria="Warmwasser"></select></label>
      <label class="wide toggle"><span data-caption="Endzeit verwenden">Endzeit verwenden</span><input id="use-end" type="checkbox" role="switch" aria-label="Endzeit verwenden" data-aria="Endzeit verwenden"></label>
      <label id="end-field" class="wide" hidden><span data-caption="Ende">Ende</span><input id="end" type="hidden"><button id="pick-end" type="button" class="secondary date-button" aria-haspopup="dialog"><span data-caption="Datum und Uhrzeit wählen">Datum und Uhrzeit wählen</span></button></label>
    </div><div id="help" class="note"></div><div class="actions"><button id="submit" type="submit"><span data-caption="Timer vormerken">Timer vormerken</span></button><button id="discard" type="button" class="secondary"><span data-caption="Eingabe verwerfen">Eingabe verwerfen</span></button></div></form>
    <div id="message" role="status" aria-live="polite"></div></ha-card>
    <dialog id="datetime-dialog" aria-labelledby="picker-title">
      <h2 id="picker-title"><span data-caption="Beginn wählen">Beginn wählen</span></h2><div id="picker-summary" class="picker-summary" aria-live="polite"></div>
      <div class="picker-tabs"><button type="button" id="tab-date"><span data-caption="1 · Datum">1 · Datum</span></button><button type="button" id="tab-time"><span data-caption="2 · Uhrzeit">2 · Uhrzeit</span></button></div>
      <div id="date-panel"><div class="month-nav"><button type="button" id="month-prev" class="secondary" aria-label="Vorheriger Monat" data-aria="Vorheriger Monat">‹</button><strong id="month-title"></strong><button type="button" id="month-next" class="secondary" aria-label="Nächster Monat" data-aria="Nächster Monat">›</button></div><div id="calendar" class="calendar"></div><div class="actions"><button type="button" id="day-today" class="secondary"><span data-caption="Heute">Heute</span></button><button type="button" id="day-tomorrow" class="secondary"><span data-caption="Morgen">Morgen</span></button></div></div>
      <div id="time-panel" hidden><div class="time-controls">
      <label><span data-caption="Stunde">Stunde</span><button type="button" id="hour-up" class="secondary" aria-label="Stunde erhöhen" data-aria="Stunde erhöhen">+</button><input id="picker-hour" type="number" inputmode="numeric" min="0" max="23" step="1" aria-label="Stunde" data-aria="Stunde"><button type="button" id="hour-down" class="secondary" aria-label="Stunde verringern" data-aria="Stunde verringern">−</button></label>
      <label><span data-caption="Minute">Minute</span><button type="button" id="minute-up" class="secondary" aria-label="Minute erhöhen" data-aria="Minute erhöhen">+</button><input id="picker-minute" type="number" inputmode="numeric" min="0" max="59" step="1" aria-label="Minute" data-aria="Minute"><button type="button" id="minute-down" class="secondary" aria-label="Minute verringern" data-aria="Minute verringern">−</button></label></div><p class="note"><span data-caption="Stunde und Minute direkt eintippen oder mit + / − einstellen. Zeit am Wohnmobil:">Stunde und Minute direkt eintippen oder mit + / − einstellen. Zeit am Wohnmobil:</span> <span id="picker-zone"></span>.</p></div>
      <div class="picker-footer"><button type="button" id="picker-cancel" class="secondary"><span data-caption="Abbrechen">Abbrechen</span></button><button type="button" id="picker-apply"><span data-caption="Übernehmen">Übernehmen</span></button></div>
    </dialog>`;
    const values={temperature:[['Aus','Aus'],...Array.from({length:26},(_,i)=>[String(i+5),`${i+5} °C`])],fan:[['Aus','Aus'],['Eco','Niedrig · Eco'],['High','Hoch']],water:[['Aus','Aus'],['Niedrig','Niedrig · 40 °C'],['Hoch','Hoch · 60 °C'],['Boost','Boost']]};
    for(const[id,opts]of Object.entries(values)){const s=this._el(id);s.append(this._option('Bitte auswählen',''));for(const[v,l]of opts)s.append(this._option(l,v));s.value='';}
    this.shadowRoot.querySelector('form').onsubmit=e=>{e.preventDefault();this._submit();};
    for(const id of ['daily','use-end'])this._el(id).onchange=()=>this._render();
    this._initPicker();
    this._el('add').onclick=()=>this._new();this._el('discard').onclick=()=>{this._editingSlot=null;this._editingJob=null;this._render();};this._render();
  }
  _option(label,value){const option=new Option(this.tr(label),value);option.dataset.caption=label;return option;}
  _resetForm(){this.shadowRoot.querySelector('form').reset();for(const id of ['start','end'])this._el(id).value='';}
  _initPicker(){
    for(const id of ['start','end'])this._el('pick-'+id).onclick=()=>this._openPicker(id);
    this._el('picker-cancel').onclick=()=>this._el('datetime-dialog').close();
    this._el('tab-date').onclick=()=>this._pickerTab('date');this._el('tab-time').onclick=()=>this._pickerTab('time');
    for(const [id,delta]of [['month-prev',-1],['month-next',1]])this._el(id).onclick=()=>{this._pickerMonth.setUTCMonth(this._pickerMonth.getUTCMonth()+delta);this._calendar();};
    for(const [id,delta]of [['day-today',0],['day-tomorrow',1]])this._el(id).onclick=()=>{const d=new Date(this._inputTime(Date.now()/1000).slice(0,10)+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+delta);this._selectDay(d.toISOString().slice(0,10));};
    for(const [part,max]of [['hour',24],['minute',60]]){
      this._el('picker-'+part).oninput=()=>this._pickerSummary();
      for(const [suffix,delta]of [['up',1],['down',-1]])this._el(part+'-'+suffix).onclick=()=>{const e=this._el('picker-'+part);e.value=String(((Number(e.value)||0)+delta+max)%max).padStart(2,'0');this._pickerSummary();};
    }
    this._el('picker-apply').onclick=()=>{
      if(!this._pickerValid())return;
      const pad=v=>String(Number(v)).padStart(2,'0');
      this._el(this._pickerTarget).value=this._pickerDay+'T'+pad(this._el('picker-hour').value)+':'+pad(this._el('picker-minute').value);
      this._el('datetime-dialog').close();this._render();
    };
  }
  _openPicker(target){
    this._pickerTarget=target;
    const value=this._el(target).value||(target==='end'?this._el('start').value:'')||this._inputTime(Date.now()/1000+3600);
    this._pickerDay=value.slice(0,10);this._pickerMonth=new Date(this._pickerDay.slice(0,7)+'-01T12:00:00Z');
    this._el('picker-hour').value=value.slice(11,13);this._el('picker-minute').value=value.slice(14,16);
    this._el('picker-title').textContent=target==='start'?this.tr('Beginn wählen'):this.tr('Ende wählen');this._el('picker-zone').textContent=this._hass.config?.time_zone||'Europe/Berlin';
    this._calendar();this._pickerTab('date');this._pickerSummary();this._el('datetime-dialog').showModal();
  }
  _pickerTab(tab){
    this._el('date-panel').hidden=tab!=='date';this._el('time-panel').hidden=tab!=='time';
    for(const name of ['date','time']){this._el('tab-'+name).classList.toggle('secondary',name!==tab);this._el('tab-'+name).setAttribute('aria-pressed',String(name===tab));}
  }
  _selectDay(day){this._pickerDay=day;this._calendar();this._pickerTab('time');this._pickerSummary();this._el('picker-hour').focus();}
  _pickerValid(){return !!this._pickerDay&&['hour','minute'].every(part=>{const e=this._el('picker-'+part);return e.value!==''&&e.checkValidity();});}
  _pickerSummary(){
    const d=new Date(this._pickerDay+'T12:00:00Z');
    const date=new Intl.DateTimeFormat(this.locale,{weekday:'short',day:'2-digit',month:'long',year:'numeric',timeZone:'UTC'}).format(d);
    const valid=this._pickerValid();this._el('picker-apply').disabled=!valid;
    d.setUTCHours(Number(this._el('picker-hour').value), Number(this._el('picker-minute').value));
    const time = valid ? new Intl.DateTimeFormat(this.locale, {timeStyle:'short',timeZone:'UTC'}).format(d) : this.tr('Bitte gültige Uhrzeit eingeben');
    this._el('picker-summary').textContent = date + ' · ' + time;
  }
  _calendar(){
    const d=this._pickerMonth,y=d.getUTCFullYear(),m=d.getUTCMonth();
    this._el('month-title').textContent=new Intl.DateTimeFormat(this.locale,{month:'long',year:'numeric',timeZone:'UTC'}).format(d);
    const locale = new Intl.Locale(this.locale);
    const first = {monday:1, saturday:6, sunday:7}[this._hass.locale?.first_weekday]
      ?? (locale.getWeekInfo?.() ?? locale.weekInfo)?.firstDay ?? 1;
    const weekdays = new Intl.DateTimeFormat(this.locale, {weekday:'short',timeZone:'UTC'});
    const grid = this._el('calendar');
    grid.replaceChildren();
    for (let offset=0; offset<7; offset++) {
      const span=document.createElement('span');
      span.className='weekday';
      span.textContent=weekdays.format(new Date(Date.UTC(2024,0,first+offset)));
      grid.append(span);
    }
    for (let i=0; i<(d.getUTCDay()-first+7)%7; i++) grid.append(document.createElement('span'));
    const fullDate = new Intl.DateTimeFormat(this.locale, {dateStyle:'full',timeZone:'UTC'});
    const count=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    for(let n=1;n<=count;n++){const day=new Date(Date.UTC(y,m,n,12)).toISOString().slice(0,10),b=document.createElement('button');b.type='button';b.textContent=n;b.dataset.date=day;b.setAttribute('aria-label',fullDate.format(new Date(day+'T12:00Z')));b.setAttribute('aria-pressed',String(day===this._pickerDay));b.onclick=()=>this._selectDay(day);grid.append(b);}
  }
  _el(id){return this.shadowRoot.getElementById(id);}
  set hass(h) {
    const previous = this.locale;
    this._hass = h;
    this._render();
    if (previous !== this.locale && this.shadowRoot.getElementById('datetime-dialog')?.open) {
      this._el('picker-title').textContent = this.tr(this._pickerTarget === 'start' ? 'Beginn wählen' : 'Ende wählen');
      this._calendar();
      this._pickerSummary();
    }
  }
  _job(slot){try{const j=JSON.parse(this._hass?.states[this._config.job_entities[slot]]?.state||'{}');return j&&typeof j==='object'&&!Array.isArray(j)?j:{};}catch{return {};}}
  _jobs(){return this._config.job_entities.map((_,slot)=>({...this._job(slot),slot})).filter(j=>j.id&&j.p!=='cancelled'&&!this._expired(j));}
  _completedAt(j){return Number(j.finished)||Date.parse(this._hass?.states[this._config.job_entities[j.slot]]?.last_changed||'')/1000;}
  _expired(j){const t=this._completedAt(j);return j.p==='done'&&!j.d&&Number.isFinite(t)&&Date.now()/1000>=t+86400;}
  _owner(){return this._hass?.states[this._config.owner_entity]?.state;}
  _free(){const entries=this._config.job_entities.map((_,i)=>({i,j:this._job(i)}));return entries.find(x=>!x.j.id||x.j.p==='cancelled')?.i??entries.find(x=>x.j.p==='done'&&x.j.id!==this._owner())?.i??entries.find(x=>x.j.p==='done')?.i;}
  _new(){const slot=this._free();if(slot===undefined)return;this._editingSlot=slot;this._editingJob=null;this._resetForm();this._message='';this._render();}
  _edit(slot){
    const j=this._job(slot);if(!['armed','waiting','error'].includes(j.p))return;
    this._editingSlot=slot;this._editingJob=JSON.parse(JSON.stringify(j));
    this._el('start').value=this._inputTime(j.s);this._el('end').value=j.e?this._inputTime(j.e):'';
    this._el('temperature').value=j.t;this._el('fan').value=j.f;this._el('water').value=j.w;
    this._el('daily').checked=!!j.d;this._el('use-end').checked=!!j.e;
    this._localError=false;this._message='Timer bearbeiten. Bis zum Speichern gilt der bisherige Zeitplan.';
    this._render();this.shadowRoot.querySelector('form').scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  _inputTime(ts){return new Date(this._wall(ts)*60000).toISOString().slice(0,16);}
  _format(ts){if(!Number(ts))return '—';return new Intl.DateTimeFormat(this.locale,{dateStyle:'short',timeStyle:'short',timeZone:this._hass?.config?.time_zone||'Europe/Berlin'}).format(new Date(ts*1000));}
  _wall(ts){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:this._hass.config?.time_zone||'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(ts*1000));const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute)/60000;}
  _inputWall(s){const m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(s);return m?Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5])/60000:NaN;}
  _overlaps(data){
    const a=this._inputWall(data.start_at),alen=data.use_end?this._inputWall(data.end_at)-a:1e9;
    return this._jobs().filter(j=>j.slot!==this._editingSlot&&['armed','waiting','executing','running','restoring'].includes(j.p)).filter(j=>{
      const b=this._wall(j.s),blen=j.e?this._wall(j.e)-b:1e9,base=Math.max(a,b),ka=Math.trunc((base-a)/1440),kb=Math.trunc((base-b)/1440);
      return(data.daily?[0,ka-1,ka,ka+1]:[0]).some(i=>i>=0&&(j.d?[0,kb-1,kb,kb+1]:[0]).some(k=>k>=0&&a+i*1440<b+k*1440+blen&&b+k*1440<a+i*1440+alen));
    });
  }
  _render(){
    if(!this._config||!this._hass)return;
    this.updateLabels();
    clearTimeout(this._expiryTimeout);
    const expiries=this._config.job_entities.map((_,slot)=>({...this._job(slot),slot})).filter(j=>j.p==='done'&&!j.d).map(j=>(this._completedAt(j)+86400)*1000-Date.now()).filter(ms=>Number.isFinite(ms)&&ms>0);
    const states = this._hass.states;
    this._el('setup-notice').hidden = Boolean(states[this._config.script_entity] && states[this._config.automation_entity] && states[this._config.owner_entity] && this._config.job_entities.every(id => states[id]));
    if(expiries.length)this._expiryTimeout=setTimeout(()=>this._render(),Math.min(...expiries,2147483647)+50);
    const jobs=this._jobs(),script=this._hass.states[this._config.script_entity];
    const setup=script&&['on','off'].includes(script.state)&&this._hass.states[this._config.automation_entity]?.state==='on'&&this._config.job_entities.every(e=>this._hass.states[e]);
    if(this._pending){const p=this._pending,j=this._job(p.slot);if((p.id===j.id&&['armed','error'].includes(j.p))||(p.operation==='cancel'&&j.p==='cancelled')||(p.operation==='finish'&&['done','waiting','error'].includes(j.p))){
      this._pending=null;clearTimeout(this._timeout);this._message=j.p==='error'?'':j.p==='armed'?'In Home Assistant vorgemerkt. Übertragung an Truma erfolgt zur Startzeit.':j.p==='cancelled'?'Zeitplan entfernt.':'Ende von Truma bestätigt.';
      if(j.p==='armed'){this._lastSubmitId=j.id;this._editingSlot=null;this._editingJob=null;this._resetForm();}
    }}
    if(this._lastSubmitId&&!jobs.some(j=>j.id===this._lastSubmitId&&j.p==='armed')){this._lastSubmitId=null;this._message='';}
    if(this._editingSlot===undefined)this._editingSlot=jobs.length?null:this._free();
    const busy=script?.state==='on'||!!this._pending;
    const container=this._el('jobs');container.replaceChildren();
    const labels={saving:'Wird gespeichert',armed:'In HA vorgemerkt',executing:'Übertragung an Truma',running:'Von Truma bestätigt',restoring:'Vorzustand herstellen',waiting:'Täglich in HA vorgemerkt',done:'Ausgeführt',error:'Fehlgeschlagen'};
    const reasons={confirmation:'Nach drei Versuchen nicht vollständig bestätigt. Teiländerungen möglich.',missed:'Start verpasst; nicht nachgeholt.',interrupted:'Ausführung unterbrochen; tatsächliche Werte prüfen.',unavailable:'Verbindung oder Betriebswerte fehlen oder eine andere Steuerung ist aktiv.',snapshot:'Vorzustand nicht vollständig bekannt.',stale:'Ende zu lange überschritten.',clock:'Ortszeit existiert wegen Zeitumstellung nicht.',superseded:'Durch späteren Timer abgelöst; ältere End-Rückstellung entfällt.'};
    for(const j of jobs.sort((a,b)=>a.s-b.s)){
      const owner=j.id===this._owner(),superseded=j.p==='running'&&!owner;
      const row=document.createElement('div');row.className='job';row.dataset.slot=j.slot;
      row.classList.toggle('confirmed',setup&&(['armed','executing','restoring'].includes(j.p)||(j.p==='running'&&owner)));row.classList.toggle('failed',j.p==='error');
      const head=document.createElement('div');head.className='head';const title=document.createElement('strong');title.textContent=j.d?this.tr('Täglich'):this.tr('Einmalig');const badge=document.createElement('span');badge.className='badge';badge.textContent=superseded?this.tr('Abgelöst'):['done','waiting'].includes(j.p)&&owner?this.tr('Zuletzt von Truma bestätigt'):this.tr(labels[j.p])||this.tr('Status unbekannt');head.append(title,badge);
      const summary=document.createElement('div');summary.className='summary';summary.textContent=`${j.p==='waiting'?this.tr('Nächster Beginn'):this.tr('Beginn')} ${this._format(j.s)}\n${j.t==='Aus'?this.tr('Heizung aus'):j.t+' °C'} · ${this.tr('Gebläse')} ${this.tr(j.f==='High'?'Hoch':j.f)} · ${this.tr('Warmwasser')} ${this.tr(j.w)}${j.e?'\n'+this.tr('Ende')+' '+this._format(j.e)+(superseded||j.r==='superseded'?' · '+this.tr('Rückstellung entfällt'):' · '+this.tr('Vorzustand wiederherstellen')):'\n'+this.tr('Ohne Endzeit · Einstellungen bleiben bestehen')}`;
      const detail=document.createElement('div');detail.className='detail';detail.textContent=superseded?this.tr(reasons.superseded):j.p==='error'?this.tr(reasons[j.r])||this.tr('Bitte HA-Meldung prüfen.'):j.r==='superseded'?this.tr(reasons.superseded):j.p==='waiting'&&owner?this.tr('Letzte Ausführung von Truma bestätigt. Der nächste Start ist in HA vorgemerkt.'):['armed','waiting'].includes(j.p)?this.tr('Noch nicht an Truma übertragen. Home Assistant führt den nächsten Start aus.'):j.p==='running'?this.tr('Startwerte von Truma bestätigt. Vorzustand für das Ende gesichert.'):j.p==='done'?(j.e?this.tr('Vorherige Einstellungen bestätigt; Zeitfenster beendet.'):this.tr('Startwerte von Truma bestätigt.')):this.tr('Rückmeldung der Box wird geprüft.');
      row.append(head,summary,detail);
      if(['armed','waiting','error','done'].includes(j.p)||superseded){const a=document.createElement('div');a.className='actions';const btn=document.createElement('button');btn.className='secondary';btn.textContent=['done','error'].includes(j.p)?this.tr('Aus Liste entfernen'):this.tr('Timer entfernen');btn.disabled=busy||!setup;const expected={...j};delete expected.slot;btn.onclick=()=>this._action('cancel',{expected_job:expected},j.slot);if(['armed','waiting','error'].includes(j.p)){const edit=document.createElement('button');edit.className='secondary';edit.textContent=this.tr('Timer bearbeiten');edit.disabled=busy||!setup;edit.onclick=()=>this._edit(j.slot);a.append(edit);}a.append(btn);row.append(a);}
      if(j.p==='running'&&owner){const a=document.createElement('div');a.className='actions';const btn=document.createElement('button');btn.className='secondary';btn.textContent=this.tr('Jetzt beenden');btn.disabled=busy;btn.onclick=()=>this._action('finish',{},j.slot);a.append(btn);row.append(a);}
      container.append(row);
    }
    const form=this.shadowRoot.querySelector('form');form.hidden=this._editingSlot==null;
    this._el('submit').textContent=this._editingJob?this.tr('Änderungen speichern'):this.tr('Timer vormerken');
    this._el('discard').textContent=this._editingJob?this.tr('Bearbeitung abbrechen'):this.tr('Eingabe verwerfen');
    for(const e of form.querySelectorAll('input,select,button'))e.disabled=busy||!setup;
    this._el('add').hidden=this._editingSlot!=null;this._el('add').disabled=busy||!setup||this._free()===undefined;
    for(const id of ['start','end']){const value=this._el(id).value;this._el('pick-'+id).textContent=value?new Intl.DateTimeFormat(this.locale,{dateStyle:'short',timeStyle:'short',timeZone:'UTC'}).format(new Date(value+'Z')):this.tr('Datum und Uhrzeit wählen');}
    this._el('end-field').hidden=!this._el('use-end').checked;this._el('end').required=this._el('use-end').checked;
    this._el('start-label').textContent=this._el('daily').checked?this.tr('Erster Beginn · danach täglich'):this.tr('Beginn');
    this._el('help').textContent=`${this.tr('Uhrzeit')}: ${this._hass.config?.time_zone||'Europe/Berlin'}. ${this._el('use-end').checked?this.tr('Am Ende werden die unmittelbar vor dem Start gelesenen Einstellungen wiederhergestellt.'):this.tr('Ohne Endzeit bleiben die neuen Einstellungen bestehen.')} ${this.tr('HA und die Verbindung zur Box müssen zur Ausführung verfügbar sein.')}`;
    this._el('message').textContent=!setup?this.tr('Die Timersteuerung ist noch nicht bereit.'):this.tr(this._message)||(this._free()===undefined?this.tr('Alle acht Timerplätze sind belegt. Zum Vormerken zuerst einen Timer entfernen.'):!jobs.length?this.tr('Alle Felder ausfüllen und den Timer gemeinsam vormerken.'):'');this._el('message').classList.toggle('error',!!this._localError||!setup);
  }
  _submit(){
    if(!this._el('start').value){this._openPicker('start');return;}
    if(this._el('use-end').checked&&!this._el('end').value){this._openPicker('end');return;}
    if(!this.shadowRoot.querySelector('form').reportValidity())return;
    const temperature=this._el('temperature').value,fan=this._el('fan').value;
    if((temperature==='Aus')!==(fan==='Aus')){this._localError=true;this._message='Bei Heizung aus Gebläse Aus wählen; sonst Niedrig oder Hoch.';this._render();return;}
    const id=typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
    const data={request_id:id,start_at:this._el('start').value,end_at:this._el('end').value,temperature,fan,water:this._el('water').value,daily:this._el('daily').checked,use_end:this._el('use-end').checked};
    if(this._editingJob)data.expected_job=this._editingJob;
    const overlaps=this._overlaps(data);
    if(overlaps.length&&!window.confirm(this.tr('Überschneidung mit folgenden Timern:')+'\n\n'+overlaps.map(j=>`${this._format(j.s)} · ${j.t==='Aus'?this.tr('Heizung aus'):j.t+' °C'}${j.d?' · '+this.tr('Täglich'):''}`).join('\n')+'\n\n'+this.tr('Der jeweils später startende Timer überschreibt die Einstellungen des früheren. Die End-Rückstellung des früheren entfällt. Bei gleichem Beginn hat der zuletzt gespeicherte Timer Vorrang.')+'\n\n'+this.tr('Diesen Timer trotzdem vormerken?')))return;
    data.overlap_ids=overlaps.map(j=>j.id).sort();this._action('submit',data,this._editingSlot);
  }
  async _action(operation,data={},slot=this._editingSlot){
    if(this._pending||this._hass.states[this._config.script_entity]?.state==='on')return;
    this._pending={operation,id:data.request_id,slot};this._localError=false;this._message=operation==='submit'?'Timer wird in HA gespeichert …':operation==='finish'?'Vorzustand wird wiederhergestellt …':'Timer wird entfernt …';this._render();
    this._timeout=setTimeout(()=>{this._pending=null;this._localError=true;this._message='Keine abschließende Rückmeldung. Bitte den Auftragsstatus prüfen.';this._render();},operation==='finish'?420000:20000);
    try{await this._hass.callService('script',this._config.script_entity.replace(/^script\./,''),{operation,slot,...data});this._render();}
    catch(e){const j=this._job(slot);if(operation==='submit'&&j.id===data.request_id&&j.p==='armed'){this._render();return;}clearTimeout(this._timeout);this._pending=null;this._localError=true;this._message=e.message||'Auftrag fehlgeschlagen.';this._render();}
  }
  connectedCallback(){this._render();}
  disconnectedCallback(){clearTimeout(this._expiryTimeout);clearTimeout(this._timeout);this._pending=null;}
  getCardSize(){return 6;}getGridOptions(){return {columns:12,min_columns:6,min_rows:6};}
}
if(!customElements.get('camper-inet-timer-card'))customElements.define('camper-inet-timer-card',CamperInetTimerCard);
window.customCards=window.customCards||[];
if (!window.customCards.some(card => card.type === 'camper-inet-timer-card')) window.customCards.push({type:'camper-inet-timer-card',get name(){return translate('Truma-Timer', uiLocale(document.querySelector('home-assistant')?.hass));},get description(){return translate('Benötigt die Truma iNet Bridge und die HA-Timer-Helfer, das Skript und die Automation.', uiLocale(document.querySelector('home-assistant')?.hass));}});

/* SPDX-License-Identifier: MIT */
// Interpret only standalone heater codes and the device's known sentence format.
const faultMeanings = {
  "W17H": {
    "de": "Wassertemperatur zu hoch",
    "en": "Water temperature too high",
    "fr": "Température de l’eau trop élevée",
    "es": "Temperatura del agua demasiado alta",
    "it": "Temperatura dell’acqua troppo alta",
    "pt": "Temperatura da água demasiado elevada"
  },
  "W18H": {
    "de": "Warmlufttemperatur zu hoch",
    "en": "Hot-air temperature too high",
    "fr": "Température de l’air chaud trop élevée",
    "es": "Temperatura del aire caliente demasiado alta",
    "it": "Temperatura dell’aria calda troppo alta",
    "pt": "Temperatura do ar quente demasiado elevada"
  },
  "W24H": {
    "de": "Versorgungsspannung niedrig",
    "en": "Supply voltage low",
    "fr": "Tension d’alimentation faible",
    "es": "Tensión de alimentación baja",
    "it": "Tensione di alimentazione bassa",
    "pt": "Tensão de alimentação baixa"
  },
  "W42H": {
    "de": "Fensterschalter meldet ein offenes Fenster",
    "en": "Window switch reports an open window",
    "fr": "Le contact de fenêtre signale une fenêtre ouverte",
    "es": "El interruptor de ventana indica que hay una ventana abierta",
    "it": "Il contatto finestra segnala una finestra aperta",
    "pt": "O interruptor da janela indica uma janela aberta"
  },
  "W255H": {
    "de": "Heizung ohne Stromversorgung oder Verbindung zum Bedienteil unterbrochen",
    "en": "Heater power supply or connection to the control panel lost",
    "fr": "Chauffage sans alimentation ou liaison avec le panneau de commande interrompue",
    "es": "Calefacción sin alimentación o sin conexión con el panel de control",
    "it": "Riscaldamento senza alimentazione o collegamento al pannello interrotto",
    "pt": "Aquecimento sem alimentação ou ligação ao painel interrompida"
  },
  "E507H": {
    "de": "Die Heizung meldet eine Unterbrechung der Gaszufuhr",
    "en": "The heater reports a loss of gas supply",
    "fr": "Le chauffage signale une coupure de son alimentation en gaz",
    "es": "La calefacción indica que se ha cortado el suministro de gas",
    "it": "Il riscaldamento segnala che la fornitura di gas si è interrotta",
    "pt": "O aquecimento indica que o fornecimento de gás foi interrompido"
  },
  "E516H": {
    "de": "Die Heizung meldet eine Unterbrechung der Gaszufuhr",
    "en": "The heater reports a loss of gas supply",
    "fr": "Le chauffage signale une coupure de son alimentation en gaz",
    "es": "La calefacción indica que se ha cortado el suministro de gas",
    "it": "Il riscaldamento segnala che la fornitura di gas si è interrotta",
    "pt": "O aquecimento indica que o fornecimento de gás foi interrompido"
  },
  "E517H": {
    "de": "Die Heizung meldet eine Unterbrechung der Gaszufuhr",
    "en": "The heater reports a loss of gas supply",
    "fr": "Le chauffage signale une coupure de son alimentation en gaz",
    "es": "La calefacción indica que se ha cortado el suministro de gas",
    "it": "Il riscaldamento segnala che la fornitura di gas si è interrotta",
    "pt": "O aquecimento indica que o fornecimento de gás foi interrompido"
  }
};
function faultDescription(item, locale) {
  const raw = String(item.code ?? '');
  if (item.source !== 'heater' && item.source !== 'panel') return raw;
  const match = raw.trim().match(/^(?:([WE])\s*([0-9]{1,3})\s*H|(?:Leider gibt es (?:die|den) )?(Warnung|Fehler|Störung)\s+([0-9]{1,3})\s*H\s*:[^\r\n]*)$/iu);
  if (!match) return raw;
  const prefix = match[1]?.toUpperCase() || (match[3].toLowerCase() === 'warnung' ? 'W' : 'E');
  if (item.severity !== (prefix === 'W' ? 'warning' : 'error')) return raw;
  const key = prefix + Number(match[2] || match[4]) + 'H';
  const meaning = faultMeanings[key];
  return meaning ? key + ' · ' + (meaning[locale.split('-')[0]] || meaning.en) : raw;
}

class CamperInetFaultCard extends LocalizedCard {
  constructor() { super(); this.attachShadow({mode:'open'}); }
  setConfig(config) {
    this._config = {entity:'sensor.truma_inet_meldungen', seen_entity:'button.truma_inet_meldungen_gesehen', restart_entity:'script.truma_heizung_neu_starten', ...config};
    this._labelsLocale = undefined;
    this.shadowRoot.innerHTML = `<style>
      :host{display:block}ha-card{padding:20px}h2{font-size:20px;margin:0 0 12px}
      #status{font-weight:600}#status.warn{color:var(--warning-color,#d5a030)}
      .note{font-size:13px;color:var(--secondary-text-color);line-height:1.5;margin:8px 0}
      .incident{padding:12px;margin:12px 0;border-radius:12px;background:var(--secondary-background-color);overflow-wrap:anywhere}
      .code{font-size:18px;font-weight:600;white-space:pre-wrap}.history{font-size:13px;margin:10px 0;line-height:1.5;overflow-wrap:anywhere}
      button{font:inherit;padding:9px 14px;border:0;border-radius:10px;background:var(--secondary-background-color);color:var(--primary-text-color);cursor:pointer;margin:8px 0}
      button:disabled{opacity:.5;cursor:default}summary{cursor:pointer;font-size:14px;margin-top:12px}
    </style><ha-card><h2><span data-caption="Meldungen">Meldungen</span></h2>${setupNotice()}<div id="status"></div><div class="note" id="fresh"></div>
      <div id="active"></div><div class="note" id="reset"></div><button id="seen"><span data-caption="Als gesehen markieren">Als gesehen markieren</span></button>
      <button id="restart"><span data-caption="Heizung neu starten">Heizung neu starten</span></button>
      <div class="note" id="result"></div><details><summary><span data-caption="Verlauf">Verlauf</span></summary><div id="history"></div></details></ha-card>`;
    this.shadowRoot.getElementById('seen').onclick=async()=>{
      const result=this.shadowRoot.getElementById('result');
      try { await this._hass.callService('button','press',{entity_id:this._config.seen_entity});
        result.dataset.caption='Gesehen angefordert · kein Gerätefehler wird zurückgesetzt.'; result.textContent=this.tr(result.dataset.caption);
      } catch(e) { result.dataset.caption='Bestätigung fehlgeschlagen. Bitte erneut prüfen.'; result.textContent=this.tr(result.dataset.caption); }
    };
    this.shadowRoot.getElementById('restart').onclick=async()=>{
      if(this._starting || this.shadowRoot.getElementById('restart').disabled) return;
      if(!window.confirm(this.tr('Ist die Ursache behoben und darf die Heizung wieder anlaufen? Raumheizung und Warmwasser werden einmal ausgeschaltet und nach drei Minuten auf die bisherigen Werte gestellt. Ein Fehlerreset ist nicht garantiert.'))) return;
      this._starting=true; this._render();
      const result=this.shadowRoot.getElementById('result');
      result.dataset.caption='Neustart läuft · Rückmeldungen werden geprüft …'; result.textContent=this.tr(result.dataset.caption);
      try {
        await this._hass.callService('script',this._config.restart_entity.slice(7),{cause_resolved:true});
        result.dataset.caption='Ablauf beendet. Das Prüfergebnis steht in den Home-Assistant-Benachrichtigungen.'; result.textContent=this.tr(result.dataset.caption);
      } catch(e) {
        result.dataset.caption='Neustart nicht erfolgreich bestätigt. Meldungen und Benachrichtigungen prüfen; es folgt kein automatischer weiterer Versuch.'; result.textContent=this.tr(result.dataset.caption);
      } finally { this._starting=false; this._render(); }
    };
    this._render();
  }
  set hass(hass) { this._hass=hass; this._render(); }
  _render() {
    if (!this._hass || !this._config) return;
    this.updateLabels();
    const entity=this._hass.states[this._config.entity], a=entity?.attributes || {};
    this.shadowRoot.getElementById('setup-notice').hidden = Boolean(entity);
    const available=entity && !['unavailable','unknown'].includes(entity.state);
    const time=v=>{const d=new Date(v);return v && Number.isFinite(d.getTime())?d.toLocaleString(this.locale):'—';};
    const byId=id=>this.shadowRoot.getElementById(id);
    byId('status').textContent=available?this.tr(entity.state):this.tr('Fehlerstatus nicht erreichbar');
    byId('status').className=available && a.fresh && !a.active?.length?'':'warn';
    byId('fresh').textContent=(available && a.fresh?this.tr('Zuletzt geprüft')+': ':this.tr('Letzter bekannter Stand')+': ')+time(a.checked);
    const active=byId('active');active.replaceChildren();
    for(const item of a.active || []) {
      const row=document.createElement('div');row.className='incident';
      const code=document.createElement('div');code.className='code';code.textContent=this.tr(item.device)+' · '+faultDescription(item,this.locale);
      const note=document.createElement('div');note.className='note';
      note.textContent=({warning:this.tr('Warnung'),error:this.tr('Störung'),command:this.tr('Nicht bestätigt'),unknown:this.tr('Unbekannte Meldung')}[item.severity] || this.tr('Meldung'))+
        ' · '+this.tr('seit')+' '+time(item.occurred)+(item.seen?' · '+this.tr('Gesehen'):' · '+this.tr('Neu'))+
        (!available || item.stale?' · '+this.tr('Noch nicht erneut geprüft'):'');
      row.append(code,note);active.append(row);
    }
    const heaterHistory = (a.history || []).filter(entry => entry.source === 'heater');
    const lastHeater = heaterHistory[heaterHistory.length - 1];
    if (available && a.fresh && a.sources?.heater?.status === 'ok' && lastHeater?.change === 'resolved'
        && !(a.active || []).some(entry => entry.source === 'heater')
        && this._hass.states['binary_sensor.truma_inet_verbindung']?.state === 'on') {
      const clear = document.createElement('div');
      clear.className = 'note';
      clear.textContent = this.tr('Nicht mehr gemeldet') + ' · ' +
        faultDescription(lastHeater, this.locale) + ' · ' + time(lastHeater.at);
      active.append(clear);
    }
    const restart=this._hass.states[this._config.restart_entity];
    const canRestart=this._config.restart_entity?.startsWith('script.') && restart && !['unavailable','unknown'].includes(restart.state);
    byId('reset').textContent=a.active?.some(x=>x.source!=='command')?
      this.tr('Ursache zuerst beheben. „Gesehen“ bestätigt nur die Meldung. Ein Neustart schaltet aus und wieder ein; er garantiert keinen Fehlerreset.'):'';
    byId('restart').hidden=!canRestart;
    byId('restart').disabled=!available || !a.fresh || this._starting || restart?.state==='on' ||
      this._hass.states['binary_sensor.truma_inet_verbindung']?.state!=='on' ||
      this._hass.states['sensor.truma_inet_timer']?.state!=='Aus' ||
      (this._hass.states['climate.truma_inet_heizung']?.state==='off' && this._hass.states['select.truma_inet_warmwasser']?.state==='Aus');
    byId('restart').textContent=this._starting || restart?.state==='on'?this.tr('Neustart läuft …'):this.tr('Heizung neu starten');
    byId('seen').hidden=!a.active?.length;
    byId('seen').disabled=!available || !a.active?.some(x=>!x.seen);
    const history=byId('history');history.replaceChildren();
    for(const item of [...(a.history || [])].reverse()) {
      const row=document.createElement('div');row.className='history';
      row.textContent=time(item.at)+' · '+this.tr(item.device)+' · '+faultDescription(item,this.locale)+' · '+
        ({occurred:this.tr('Aufgetreten'),seen:this.tr('Gesehen'),resolved:this.tr('Nicht mehr gemeldet')}[item.change] || item.change);
      history.append(row);
    }
    if(!a.history?.length) history.textContent=this.tr('Noch keine Meldungen erfasst.');
  }
  getCardSize() { return 3; }
  getGridOptions() { return {columns:12,min_columns:6,min_rows:2}; }
}
if(!customElements.get('camper-inet-fault-card')) customElements.define('camper-inet-fault-card',CamperInetFaultCard);
window.customCards=window.customCards || [];
if (!window.customCards.some(card => card.type === 'camper-inet-fault-card')) window.customCards.push({type:'camper-inet-fault-card',get name(){return translate('Truma Meldungen', uiLocale(document.querySelector('home-assistant')?.hass));},get description(){return translate('Meldungen von der Truma iNet Bridge. Erfordert Bridge und MQTT.', uiLocale(document.querySelector('home-assistant')?.hass));}});
})();
