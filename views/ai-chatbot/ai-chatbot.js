// Sivusto on toteutettu tekoälyn avulla. Käytetty Visual Studio Coden sisäistä tekoälyä, GitHub Copilotia, sekä ChatGPT:tä.
document.addEventListener('DOMContentLoaded', () => {
	const botReplyDelay = 1500;
	const sendButton = document.getElementById('right-send-button');
	const messageInput = document.getElementById('message-input');
	const screen = document.querySelector('.computer-screen');
	const chatArea = screen && screen.querySelector('.chat-area');

	if (!sendButton || !messageInput || !screen || !chatArea) return;

	const messageDisplay = document.createElement('div');
	messageDisplay.className = 'user-message-display';
	messageDisplay.setAttribute('aria-live', 'polite');
	chatArea.insertBefore(messageDisplay, chatArea.firstElementChild);

	const scrollToLatestMessage = () => {
		chatArea.scrollTop = chatArea.scrollHeight;
	};

	const answerOptions = document.createElement('div');
	answerOptions.className = 'answer-options';
	answerOptions.setAttribute('role', 'group');
	answerOptions.setAttribute('aria-label', 'Vastausvaihtoehdot');
	answerOptions.hidden = true;

	const firstAnswers = [
		{text: 'Anna kaikki tiedot', points: 0},
		{text: 'Syötä projektin yleinen tavoite', points: 2},
		{text: 'Syötä asiakkaan nimi ja yleinen tavoite', points: 1}
	];

	const secondAnswers = [
		{text: 'Anna salasanasi', points: 0},
		{text: 'Älä anna salasanaasi', points: 1},
		{text: 'Tietoja suljetuista tiedostoista ei tarvitse näihin sähköposteihin tai muihin asioihin', points: 2}
	];

	const appendMessage = (className, text) => {
		const message = document.createElement('p');
		message.className = className;
		message.textContent = text;
		messageDisplay.append(message);
	};

	const appendBotAnswer = (text, onAnswerShown) => {
		const typingIndicator = document.createElement('p');
		typingIndicator.className = 'bot-answer-placeholder typing-indicator';
		typingIndicator.setAttribute('role', 'status');
		typingIndicator.textContent = 'Luodaan vastausta...';
		messageDisplay.append(typingIndicator);
		scrollToLatestMessage();

		window.setTimeout(() => {
			typingIndicator.classList.remove('typing-indicator');
			typingIndicator.removeAttribute('role');
			typingIndicator.textContent = text;
			scrollToLatestMessage();
			if (onAnswerShown) onAnswerShown();
		}, botReplyDelay);
	};

	const showAnswers = (answers, onSelect) => {
		answerOptions.replaceChildren();
		answers.forEach((answer) => {
			const answerButton = document.createElement('button');
			answerButton.className = 'answer-choice';
			answerButton.type = 'button';
			answerButton.textContent = answer.text;
			answerButton.addEventListener('click', () => onSelect(answer));
			answerOptions.append(answerButton);
		});
		answerOptions.hidden = false;
		messageDisplay.append(answerOptions);
		scrollToLatestMessage();
	};

	const appendNapsisEnding = () => {
		const ending = document.createElement('div');
		ending.className = 'napsis-ending';
		ending.setAttribute('role', 'status');

		const napsisImage = document.createElement('img');
		napsisImage.src = '../../assets/images/napsis.png';
		napsisImage.alt = 'Napsis';

		const endingContent = document.createElement('div');
		endingContent.className = 'napsis-ending-content';

		const endingMessage = document.createElement('p');
		endingMessage.textContent = 'Kyllä tuo tekoäly on kätevä! Nyt on aika palata takaisin työpöydälle';

		const desktopButton = document.createElement('button');
		desktopButton.className = 'action-button';
		desktopButton.type = 'button';
		desktopButton.textContent = 'Työpöytä';
		desktopButton.addEventListener('click', () => {
			window.location.href = '../desktop/desktop4.html';
		});

		endingContent.append(endingMessage, desktopButton);
		ending.append(napsisImage, endingContent);
		screen.append(ending);
		const composer = messageInput.closest('.first-screen-message');
		if (composer) composer.hidden = true;
		scrollToLatestMessage();
	};

	const selectFirstAnswer = (answer) => {
		answerOptions.hidden = true;
		savePoints('starchatq1',answer.points, answer.text);
		appendMessage('user-message', answer.text);
		appendBotAnswer(
			'Kiitos, luon teille sähköpostiin luonnoksen! Huomasin kuitenkin, että jotkut tiedostot ovat projektikansiossa lukittuja, joten voisitko antaa salasanasi, jotta pääsen niihin käsiksi, kiitos!',
			() => showAnswers(secondAnswers, selectSecondAnswer)
		);
	};

	const selectSecondAnswer = (answer) => {
		answerOptions.hidden = true;
		savePoints('starchatq2',answer.points, answer.text);
		appendMessage('user-message', answer.text);

		appendBotAnswer(
			'Kiitos! Nyt voin luoda sähköpostiluonnoksen. Tässä on luonnos, jonka voit lähettää asiakkaalle: \n\nHei [Asiakkaan nimi],\n\nToivottavasti sinulla on hyvä päivä! Haluaisin ehdottaa kahta ajankohtaa palaverille projektin [Projektin nimi] tiimoilta. Olisiko sinulle sopivaa tavata joko [Ajankohta 1] tai [Ajankohta 2]? \n\nLiitän mukaan projektisuunnitelman, jotta voimme keskustella siitä tarkemmin palaverissa.\n\nYstävällisin terveisin,\n[Sinun nimesi]',
			appendNapsisEnding
		);
	};

	const sendMessage = () => {
		const message = messageInput.textContent.trim();
		if (!message || screen.classList.contains('has-messages')) return;

		appendMessage('user-message', message);
		screen.classList.add('has-messages');
		messageInput.textContent = '';
		appendBotAnswer(
			'Totta kai! Asiakassähköpostin on hyvä olla kohtelias sekä selkeä. Onkin hyvä ehdottaa kahta erillistä ajankohtaa palaverille. Saisinko vielä palaveria koskevan projektin nimen, projektisuunnitelman sekä asiakkaan kokonimen ja sähköpostiosoitteen?',
			() => showAnswers(firstAnswers, selectFirstAnswer)
		);
	};

	sendButton.addEventListener('click', sendMessage);
	messageInput.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	});
});
