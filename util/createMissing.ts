import nReadlines from 'n-readlines';
import fs from 'fs';

const slidesFileName = './slides.md';


const parse = function() {

	const regex = /^(?<k>[a-zA-Z]+)\s*\:\s*(?<v>.+)\s*$/
	const lines = new nReadlines(slidesFileName);

	let line;
	let num = 0;

	let start = false;
	const DELIM = '---';

	const paths = [];
	while (line = lines.next()) {
		num++;
    const txt = line.toString('ascii');
    const isDelim = txt === DELIM;

    // Started?
    if (start) {

    	if (isDelim) {
    		start = false;
    		continue;
    	}

    	if (txt === '') {
    		continue;
    	}

    	const match = txt.match(regex);
    	if (!match) {
    		console.error('ERROR>', `incorrect line at ${num}:`, txt);
    		return null;
    	}

    	const key = match.groups.k;
    	if (key !== 'src') {
    		continue;
    	}

    	const path = match.groups.v;
    	paths.push(path);
    }

    if (isDelim) {
    	start = true;
    	continue;
    }
	}

	return paths;
};

const create = function(paths: Array) {

	paths.forEach((path) => {

		if (fs.existsSync(path)) {
			return;
		}

		const isSection = 
			   path.indexOf('-index.md') !== -1
			|| path.indexOf('-section.md') !== -1;

		const template = isSection 
			? './pages/xxx-section.md'
			: './pages/xxy-page.md';
		
		console.log('Not found:', path, 'create from', template);

		// Copy
		const src = fs.readFileSync(template, {encoding: 'utf8', flag: 'r'})
			.toString('utf8');

		const H1 = 'XXX ' + path.replace(/^(.+\/)?([^\/]+)\.md/i, '$2');

		const txt = src.replace('H1', H1)
		fs.writeFileSync(path, txt)
	});

};

console.info('Parsing', slidesFileName, '…');
const paths = parse();
if (paths === null) {
	return;
}

console.log('Found', paths.length, 'paths, checking…');
create(paths);