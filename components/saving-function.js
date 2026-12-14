window.savePoints = (question, points, text) => {
		const currentPoints = Number(localStorage.getItem('points')) || 0;
		localStorage.setItem('points', currentPoints + points);

		const answers = JSON.parse(localStorage.getItem('answertext')) || {};
		answers[question] = {
			answer: text,
			points: points
		};
		localStorage.setItem('answertext', JSON.stringify(answers));
	};