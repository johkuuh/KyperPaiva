// Sivusto on toteutettu tekoälyn avulla. Käytetty Visual Studio Coden sisäistä tekoälyä, GitHub Copilotia, sekä ChatGPT:tä.
document.addEventListener('DOMContentLoaded', () => {
	const replyDelay = 500;
	const messages = document.querySelector('.puhelin-viestit');

	if (!messages) return;


	const options = [
	{text: 'Kiitos käyn testaamassa, että pääsen sisälle!',  points: 0},
	{text: 'Pitäisikö tästä kysyä IT-tuelta, miksi omat tunnukset eivät enää toimi?', points: 2},
	{text: 'Kannattaako tuota salasanaa jakaa tänne?', points: 1}
    ];

	const answerOptions = document.createElement('div');
	answerOptions.className = 'puhelin-vastausvaihtoehdot';
	answerOptions.setAttribute('role', 'group');
	answerOptions.setAttribute('aria-label', 'Vastausvaihtoehdot');
	messages.append(answerOptions);

	const scrollToLatestMessage = () => {
		messages.scrollTop = messages.scrollHeight;
	};

	const appendUserMessage = (text) => {
		const message = document.createElement('div');
		message.className = 'lahetetty-viesti';
		const paragraph = document.createElement('p');
		paragraph.textContent = text;
		message.append(paragraph);
		messages.insertBefore(message, answerOptions);
	};

	const appendNapsisEnding = () => {
		const phoneScreen = document.querySelector('.puhelin-naytto');
		if (!phoneScreen) return;

		const ending = document.createElement('div');
		ending.className = 'phone-napsis-ending';
		ending.setAttribute('role', 'status');

		const image = document.createElement('img');
		image.src = '../../assets/images/napsis.png';
		image.alt = 'Napsis';

		const message = document.createElement('p');
		message.textContent = 'Aika palata työkoneelle, mutta käydäänpäs ensin kahvitauolla';

		const coffeeLink = document.createElement('a');
		coffeeLink.className = 'phone-break-link';
		coffeeLink.href = '../break/break.html';
		coffeeLink.setAttribute('aria-label', 'Siirry kahvitauolle');
		coffeeLink.title = 'Kahvitauko';

		const coffeeIcon = document.createElement('span');
		coffeeIcon.className = 'material-symbols-rounded';
		coffeeIcon.setAttribute('aria-hidden', 'true');
		coffeeIcon.textContent = 'coffee';

		coffeeLink.append(coffeeIcon);
		ending.append(image, message, coffeeLink);
		phoneScreen.append(ending);
		phoneScreen.classList.add('has-napsis-ending');
		scrollToLatestMessage();
	};

	const submitAnswer = (option) => {
	if (!option || answerOptions.hidden) return;

	answerOptions.hidden = true;

	savePoints('phoneq1',option.points, option.text);
	appendUserMessage(option.text);
	scrollToLatestMessage();

	window.setTimeout(() => {
		scrollToLatestMessage();
		appendNapsisEnding();
	}, replyDelay);
	};

	options.forEach((option) => {
		const button = document.createElement('button');
		button.className = 'puhelin-vastausvaihtoehto';
		button.type = 'button';
		button.textContent = option.text;
		button.addEventListener('click', () => submitAnswer(option));
		answerOptions.append(button);
	});
});