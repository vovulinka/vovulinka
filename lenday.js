var gad = false;
var cday;
var yy = false;
var cpos;
var cities;

function WFoot() {
    d = new Date();
    y = d.getFullYear();
    var footHTML = '<p><a href="mailto:vovulinka@yandex.ru">© 2008-' + y + ' Антонов Владимир Николаевич</a></p>';
    footer.innerHTML = footHTML;
	if(window.matchMedia("(any-pointer: coarse)").matches) {
		gad = true;
		} else {
		gad = false;
	}
}

function Adapt() {
	if (gad) {
		document.getElementById('latField').className = "gad-lat";		
		document.ondragstart = noselect;
		document.onselectstart = noselect;
		document.oncontextmenu = noselect;
		function noselect() {return false;}			
		} else { 
		document.getElementById('latField').className = "";
		document.getElementById('head').className = "comp-head";
		var compHTML ='<div id="choice" class="comp-choice"><label>Дата:</label><input type="date" id="dateField"  class="comp-date"/><label>Широта:</label><input type="number" id="latField" class="comp-lat" onchange="this.value=checkLat(this.value)" value="56" min="-90" max="90" step="1"/><span id="cityField" class="comp-city"></span></div><div id="inf" class="comp-inf"><div id="inf1" class="comp-inf1"></div><div id="inf2" class="comp-inf2"><div id="svgmap"><svg id= "svgl" width="300" height="" viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" version="1.1"><line id="mapline" x1="0" y1="90" x2="360" y2="90" stroke-width="2" stroke="white" /></svg></div></div></div>';
		document.getElementById('look').innerHTML = compHTML;		
		document.getElementById('dateField').valueAsDate = new Date();
		(function() {document.querySelector('#latField').addEventListener('keydown', function(e) {if (e.keyCode === 13) {document.getElementById('latField').blur(); CreateGraf();}});})();
		document.querySelector('#latField').addEventListener('change', function (event) {CreateGraf();}); 
		document.querySelector('#dateField').addEventListener('change', function (event) {GetInfo();}); 
	}
	CreateGrid();
	CreateGraf();
}

function CreateGrid() {
    var grafgrid = document.getElementById('m_grid');
    var graftext = document.getElementById('m_text');
    var gridHTML = '<line x1=0 y1=1 x2=400.00 y2=1 stroke="gray" /><line x1=0 y1=60 x2=400.00 y2=60 stroke="gray" /><line x1=0 y1=120 x2=400.00 y2=120 stroke="gray" /><line x1=0 y1=10 x2=400.00 y2=10 /><line x1=0 y1=20 x2=400.00 y2=20 /><line x1=0 y1=30 x2=400.00 y2=30 /><line x1=0 y1=40 x2=400.00 y2=40 /><line x1=0 y1=50 x2=400.00 y2=50 /><line x1=0 y1=70 x2=400.00 y2=70 /><line x1=0 y1=80 x2=400.00 y2=80 /><line x1=0 y1=90 x2=400.00 y2=90 /><line x1=0 y1=100 x2=400.00 y2=100 /><line x1=0 y1=110 x2=400.00 y2=110 />';
	var textHTML = '<text x="9" y="59" font-size="5">12 часов</text><text x="10" y="109" >2</text><text x="10" y="99" >4</text><text x="10" y="89" >6</text><text x="10" y="79" >8</text><text x="10" y="69" >10</text><text x="10" y="49" >14</text><text x="10" y="39" >16</text>	<text x="10" y="29" >18</text><text x="10" y="19" >20</text><text x="10" y="9" >22</text>'
	textHTML += '<text x="24" y="118">Январь</text><text x="53" y="118">Февраль</text><text x="86" y="118">Март</text><text x="114" y="118">Апрель</text><text x="147" y="118">Май</text><text x="176" y="118">Июнь</text><text x="207" y="118">Июль</text><text x="237" y="118">Август</text><text x="265" y="118">Сентябрь</text><text x="296" y="118">Октябрь</text><text x="328" y="118">Ноябрь</text><text x="357" y="118">Декабрь</text>'
	if (yy == true){ 
		gridHTML += '<line x1=17 y1=0 x2=17 y2=120 stroke="gray"/><line x1=383 y1=0 x2=383 y2=120 stroke="gray"/><line x1=48 y1=0 x2=48 y2=120 /><line x1=77 y1=0 x2=77 y2=120 /><line x1=108 y1=0 x2=108 y2=120 /><line x1=138 y1=0 x2=138 y2=120 /><line x1=169 y1=0 x2=169 y2=120 /><line x1=199 y1=0 x2=199 y2=120  /><line x1=230 y1=0 x2=230 y2=120 /><line x1=261 y1=0 x2=261 y2=120 /><line x1=291 y1=0 x2=291 y2=120 /><line x1=322 y1=0 x2=322 y2=120 /><line x1=352 y1=0 x2=352 y2=120 />';
		} else {
		gridHTML += '<line x1=17 y1=0 x2=17 y2=120 stroke="gray"/><line x1=382 y1=0 x2=382 y2=120 stroke="grey"/><line x1=48 y1=0 x2=48 y2=120 /><line x1=76 y1=0 x2=76 y2=120 /><line x1=107 y1=0 x2=107 y2=120 /><line x1=137 y1=0 x2=137 y2=120 /><line x1=168 y1=0 x2=168 y2=120 /><line x1=198 y1=0 x2=198 y2=120  /><line x1=229 y1=0 x2=229 y2=120 /><line x1=260 y1=0 x2=260 y2=120 /><line x1=290 y1=0 x2=290 y2=120 /><line x1=321 y1=0 x2=321 y2=120 /><line x1=351 y1=0 x2=351 y2=120 />';
	}
	grafgrid.innerHTML = gridHTML;
	graftext.innerHTML = textHTML;
}


function CreateGraf() {
    var newpoints = "0,0";
    var svg_h = document.getElementById('svgmap').offsetHeight;
    var latgrad = document.getElementById('latField').value;
    var lat = document.getElementById('latField').value * Math.PI / 180;
    var ml = document.getElementById('mapline');
    for (var k = -17; k < 401; k++) {
        var skl = Math.PI / 180 * 23.45 * Math.sin(Math.PI / 180 * (360 / 365.25 * (k -17 - 80)));
		// if (k==50) {alert(cday+" - "+skl)};
        macos = -Math.tan(skl) * Math.tan(lat*0.975);
        if (macos < -1) {
			macos = -1;
			} else if (macos > 1) {
			macos = 1;
		}
		len = 24 / Math.PI * Math.acos(macos);
		newpoints += "" + k + "," + (120 - 5 * Math.round(len * 1000) / 1000) + " ";
	}
    newpoints += "400,0";
    document.getElementById('singraf').setAttribute("points", newpoints);
    ml.setAttribute('y1',  - (latgrad - 90));
    ml.setAttribute('y2',  - (latgrad - 90));
	
	if (latgrad == 56.2873) {
		// document.getElementById('cityField').innerHTML = "1234567890123456789012345";
		document.getElementById('cityField').innerHTML = "Улин, Тверская обл.";
		} else {
		latcity = cities.filter(function(item) {return Math.round(item.lat) == latgrad;})[0];
		if (latcity == undefined) {
			document.getElementById('cityField').innerHTML = "";		
			} else {
			document.getElementById('cityField').innerHTML = ""+latcity.city + " " +latcity.lat;
		}
	}
	
    GetInfo();
}

function GetInfo() { // last version
    var cp = document.getElementById('pointgraf');
    var infoHTML = "";
	cday = daysFromStart();
	y = document.getElementById('dateField').valueAsDate.getFullYear();
	if ((Math.trunc(y/4)-Math.round(y/4)) == 0) {yy = true}
	
    var cx = cday + 17;
    var lat = (document.getElementById('latField').value) * Math.PI / 180;
	var skl = Math.PI / 180 * 23.45 * Math.sin(Math.PI / 180 * (360 / 365.25 * (cday - 80)));
	var pskl = Math.PI / 180 * 23.45 * Math.sin(Math.PI / 180 * (360 / 365.25 * (cday - 81)));
	
    macos = -Math.tan(skl) * Math.tan(lat*0.975);
    pmacos = -Math.tan(pskl) * Math.tan(lat*0.975);
    if (macos < -1) {
        macos = -1;
		} else if (macos > 1) {
        macos = 1;
	};
    if (pmacos < -1) {
        pmacos = -1;
		} else if (pmacos > 1) {
        pmacos = 1;
	};
    len = 24 / Math.PI * Math.acos(macos);
    clen = Math.round(24 / Math.PI * Math.acos(macos) * 1000) / 1000;
    graflen = 120 - 5 * clen;
    plen = Math.round(24 / Math.PI * Math.acos(pmacos) * 1000) / 1000;
    textlen = intToStr(len);
	
	dif = clen - plen;
	if (len == 0) {
		infoHTML += "<p><span class='invar'>Световой день: </span> Полярная ночь</p>";
		} else if (len == 24) {
		infoHTML += "<p><span class='invar'>Световой день: </span>24 часа</p>";
		} else {
		infoHTML += "<p><span class='invar'>Световой день: </span>" + textlen + "</p>";
	}
	
	if (Math.abs(dif) ==  0) {
		infoHTML += "<p><span class='invar'> - </span></p>";
		} else if (Math.abs(dif) <= 0.008) {
		dm = 0;
		ds = Math.round(dif*3600);
		if (dif > 0) {
			infoHTML += "<p><span class='invar'>Увеличение за день на: &nbsp</span>" + ds + " сек</p>";
			} else {
			infoHTML += "<p><span class='invar'>Уменьшение за день на: &nbsp</span>" + (-ds) + " сек</p>";
		}
		} else if (Math.abs(dif) <= 0.99) {
		dh = 0;
		dm = Math.round(dif*60);
		ds = 0;
		
		if (dif > 0) {
			infoHTML += "<p><span class='invar'>Увеличение за день на: &nbsp</span>" + dm + " мин</p>";
			} else {
			infoHTML += "<p><span class='invar'>Уменьшение за день на: &nbsp</span>" + (-dm) + " мин</p>";
		}
		} else {
		dh = Math.trunc(dif);
		dm = Math.round((dif - dh)*60);
		ds = 0;
		if ((len - plen) >= 0) {
			infoHTML += "<p><span class='invar'>Увеличение за день на: &nbsp</span>"+ dh + " ч " + dm + " мин</p>";
			} else {
			infoHTML += "<p><span class='invar'>Уменьшение за день на: &nbsp</span>"+ -dh + " ч " + (-dm) + " мин</p>";
		}
	}
	
	if (lat >= 0) {
		if (cday <= 172 || cday >= 355) {
			ch12 = len - len12();
			if (len == 24 || len == 0) {
				infoHTML += "<p><span class='invar'>-</span></p>";
				} else {
				infoHTML += "<p><span class='invar'>Увеличение с 21 декабря на: &nbsp</span>" + intToStr(ch12) + "</p>";
			}
			} else if (cday > 172 && cday < 355) {
			if (len == 24 || len == 0) {
				infoHTML += "<p><span class='invar'>-</span></p>";
				} else {
				ch6 = len6() - len;
				infoHTML += "<p><span class='invar'>Уменьшение с 21 июня на: &nbsp</span>" + intToStr(ch6) + "</p>";
			}
		}		
		} else {
		if (cday <= 172 || cday >= 355) {
			ch12 = len - len12();
			if (len == 24 || len == 0) {
				infoHTML += "<p><span class='invar'>-</span></p>";
				} else {
				infoHTML += "<p><span class='invar'>Уменьшение с 21 декабря на: &nbsp</span>" + intToStr(-ch12) + "</p>";
			}
			} else if (cday > 172 && cday < 355) {
			if (len == 24 || len == 0) {
				infoHTML += "<p><span class='invar'>-</span></p>";
				} else {
				ch6 = len6() - len;
				infoHTML += "<p><span class='invar'>Увеличение с 21 июня на: &nbsp</span>" + intToStr(-ch6) + "</p>";
			}
		}
		
	}
	
	if (gad) {
		infoHTML += "<p class='gad-prim'>";	
		}else {
		infoHTML += "<p class='comp-prim'>";	
	}
    infoHTML += "ПРИМЕЧАНИЕ:  <i>Планета наша не идеальный шар; есть горы и низменности. Тут тангенсы и синусы при расчете не помогут. Этот расчет не учитывает долготу и высоту над уровнем моря, но приблизительно - ориентировочно дает нужную информацию. </i></p>";
    inf1.innerHTML = infoHTML;
    cp.setAttribute("cx", cx);
    cp.setAttribute("cy", graflen);
}


function daysFromStart() {
    var dfrom = document.getElementById('dateField').valueAsDate.getDate();
    var cyear = document.getElementById('dateField').valueAsDate.getFullYear();
    var cmonth = document.getElementById('dateField').valueAsDate.getMonth();
    if (cmonth == 0) {
        dfrom += 0;
		} else if (cmonth == 1) {
        dfrom += 31;
		} else if (cmonth == 2) {
        dfrom += 31 + 28;
		} else if (cmonth == 3) {
        dfrom += 31 + 28 + 31;
		} else if (cmonth == 4) {
        dfrom += 31 + 28 + 31 + 30;
		} else if (cmonth == 5) {
        dfrom += 31 + 28 + 31 + 30 + 31;
		} else if (cmonth == 6) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30;
		} else if (cmonth == 7) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30 + 31;
		} else if (cmonth == 8) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31;
		} else if (cmonth == 9) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30;
		} else if (cmonth == 10) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 31;
		} else if (cmonth == 11) {
        dfrom += 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 31 + 30;
	}
	return dfrom;
}

function intToStr(len) {
    var hmstr = "";
    ch = Math.trunc(len);
    cm = Math.round((len - ch) * 60);
	if (len == 24) {
		hmstr = '24 часа';
		} else if (ch == 0) {
		hmstr = '&nbsp' + cm + ' мин';
		} else {
		hmstr = '&nbsp' + ch + ' ч&nbsp ' + cm + ' мин';
	}
    return hmstr;
}

function len6() {
    var lat = document.getElementById('latField').value * 3.1416 / 180;
	var skl = Math.PI / 180 * 23.45 * Math.sin(Math.PI / 180 * (360 / 365.25 * (172- 80)));
	macos = -Math.tan(skl) * Math.tan(lat*0.975);
    if (macos < -1) {
        macos = -1;
		} else if (macos > 1) {
        macos = 1;
	};
    var lenw = 24 / Math.PI * Math.acos(macos);
    return lenw;
}

function len12() {
    var lat = document.getElementById('latField').value * 3.1416 / 180;
	var skl = Math.PI / 180 * 23.45 * Math.sin(Math.PI / 180 * (360 / 365.25 * (355- 80)));
	macos = -Math.tan(skl) * Math.tan(lat*0.975);
	
    if (macos < -1) {
        macos = -1;
		} else if (macos > 1) {
        macos = 1;
	};
    var lenw = 24 / Math.PI * Math.acos(macos);
    return lenw;
}
function AddLat() {
	var clat = parseInt(document.getElementById('latField').value); 
    if (clat < 90) {
		document.getElementById('latField').value = clat+1;
		CreateGraf();
	} 
}
function DropLat() {
	var clat = parseInt(document.getElementById('latField').value); 
    if (clat > -90) {
		document.getElementById('latField').value = clat-1;
		CreateGraf();
	} 
}
function checkLat(l) {
    if (l > 90) {
        return 90;
		} else if (l < -90) {
        return -90;
	}
    return l;
}

cities = [
	{city:'Savissivik, Greenland',lat:76.02},
	{city:'Земля Бунге, Россия',lat:74.9},
	{city:'Диксон, Россия',lat:73.51},
	{city:'Сындасско, Россия',lat:73.25},
	{city:'Хатанга, Россия',lat:71.98},
	{city:'Гыда, Россия',lat:70.88},
	{city:'Певек, Россия',lat:69.7},
	{city:'Мурманск, Россия',lat:68.97},
	{city:'Билибино, Россия',lat:68.06},
	{city:'Салехард, Россия',lat:66.53},
	{city:'Усинск, Россия',lat:65.99},
	{city:'Анадырь, Россия',lat:64.73},
	{city:'Онега, Россия',lat:63.91},
	{city:'Медвежьегорск, Россия',lat:62.91},
	{city:'Якутск, Россия',lat:62.03},
	{city:'Ханты-Мансийск, Россия',lat:61},
	{city:'Санкт-Петербург, Россия',lat:59.94},
	{city:'Вологда, Россия',lat:59.22},
	{city:'Пермь, Россия',lat:58.01},
	{city:'Иваново, Россия',lat:57},
	{city:'Москва, Россия',lat:55.75},
	{city:'Новосибирск, Россия',lat:54.51},
	{city:'Тула, Россия',lat:54.31},
	{city:'Самара, Россия',lat:52.61},
	{city:'Чита, Россия',lat:52.03},
	{city:'Нововоронеж, Россия',lat:51.18},
	{city:'Благовещенск, Россия',lat:50.15},
	{city:'Волгоград, Россия',lat:48.71},
	{city:'Донецк, Россия',lat:48.02},
	{city:'Ростов-на-Дону, Россия',lat:47.22},
	{city:'Астрахань, Россия',lat:46.35},
	{city:'Краснодар, Россия',lat:45.04},
	{city:'Сочи, Россия',lat:43.59},
	{city:'Владивосток, Россия',lat:43.12},
	{city:'Дербент, Россия',lat:42.06},
	{city:'Ташкент,  Узбекистан',lat:41.27},
	{city:'Ереван,  Армения',lat:40.18},
	{city:'Washington,  United States',lat:38.9},
	{city:'Ашхабат,  Туркменистан',lat:37.93},
	{city:'Tunis,  Tunisia',lat:36.8},
	{city:'Tehran,  Iran',lat:35.68},
	{city:'Nicosia,  Cyprus',lat:35.17},
	{city:'Rabat,  Morocco',lat:34.03},
	{city:'Tripoli,  Libya',lat:32.9},
	{city:'Amman,  Jordan',lat:31.93},
	{city:'Jerusalem,  Israel',lat:31.47},
	{city:'Cairo,  Egypt',lat:30.05},
	{city:'Kuwait City,  Kuwait',lat:29.37},
	{city:'Kathmandu,  Nepal',lat:27.7},
	{city:'Thimphu,  Bhutan',lat:27.47},
	{city:'Manama,  Bahrain',lat:26.22},
	{city:'Taipei,  Taiwan',lat:25.03},
	{city:'Dhaka,  Bangladesh',lat:23.73},
	{city:'Havana,  Cuba',lat:23.13},
	{city:'Victoria,  Hong Kong',lat:22.18},
	{city:'Hanoi,  Vietnam',lat:21.03},
	{city:'Naypyidaw,  Myanmar',lat:19.75},
	{city:'Mexico City,  Mexico',lat:19.43},
	{city:'Kingston,  Jamaica',lat:17.98},
	{city:'Hyderabad,  India',lat:17.36},
	{city:'Khartoum,  Sudan',lat:15.63},
	{city:'Dakar,  Senegal',lat:14.68},
	{city:'Bangkok,  Thailand',lat:13.75},
	{city:'Bridgetown,  Barbados',lat:13.1},
	{city:'Managua,  Nicaragua',lat:12.13},
	{city:'Caracas,  Venezuela',lat:10.5},
	{city:'San José,  Costa Rica',lat:9.93},
	{city:'Addis Ababa,  Ethiopia',lat:9.02},
	{city:'Freetown,  Sierra Leone',lat:8.48},
	{city:'Georgetown,  Guyana',lat:6.8},
	{city:'Paramaribo,  Suriname',lat:5.87},
	{city:'Bogotá,  Colombia',lat:4.58},
	{city:'Yaoundé,  Cameroon',lat:3.87},
	{city:'Kuala Lumpur,  Malaysia',lat:3.13},
	{city:'Mogadishu,  Somalia',lat:2.03},
	{city:'Singapore,  Singapore',lat:1.28},
	{city:'Quito,  Ecuador',lat:-0.25},
	{city:'Nairobi, Kenya',lat:-1.29},
	{city:'Guayaquil, Ecuador',lat:-2.19},
	{city:'Palembang, Indonesia',lat:-2.99},
	{city:'Mombasa, Kenya',lat:-4.05},
	{city:'Teresina, Brazil',lat:-5.09},
	{city:'Jakarta, Indonesia',lat:-6.18},
	{city:'Semarang, Indonesia',lat:-6.99},
	{city:'Malang, Indonesia',lat:-7.98},
	{city:'Luanda, Angola',lat:-8.84},
	{city:'Rio Branco, Brazil',lat:-9.98},
	{city:'Aracaju, Brazil',lat:-10.91},
	{city:'Lima, Peru',lat:-12.06},
	{city:'Salvador, Brazil',lat:-12.98},
	{city:'Lilongwe, Malawi',lat:-13.97},
	{city:'Lubango, Angola',lat:-14.92},
	{city:'Blantyre, Malawi',lat:-15.79},
	{city:'Betsiboka, Madagascar',lat:-16.87},
	{city:'Harare, Zimbabwe',lat:-17.83},
	{city:'Sucre, Bolivia',lat:-19.05},
	{city:'Belo Horizonte, Brazil',lat:-19.93},
	{city:'Ribeirão Prêto, Brazil',lat:-21.18},
	{city:'São Carlos, Brazil',lat:-22.02},
	{city:'Rio de Janeiro, Brazil',lat:-22.91},
	{city:'Praia Grande, Brazil',lat:-24.01},
	{city:'Cascavel, Brazil',lat:-24.96},
	{city:'Matola, Mozambique',lat:-25.97},
	{city:'Blumenau, Brazil',lat:-26.92},
	{city:'Gold Coast, Australia',lat:-28.02},
	{city:'Bloemfontein, South Africa',lat:-29.12},
	{city:'Porto Alegre, Brazil',lat:-30.03},
	{city:'Córdoba, Argentina',lat:-31.42},
	{city:'Perth, Australia',lat:-31.96},
	{city:'Santiago, Chile',lat:-33.44},
	{city:'Cape Town, South Africa',lat:-33.93},
	{city:'Montevideo, Uruguay',lat:-34.91},
	{city:'Linares, Chile',lat:-35.85},
	{city:'Auckland, New Zealand',lat:-36.85},
	{city:'Melbourne, Australia',lat:-37.81},
	{city:'Neuquén, Argentina',lat:-38.95},
	{city:'Valdivia, Chile',lat:-39.81},
	{city:'Wellington, New Zealand',lat:-41.29},
	{city:'Ancud, Chile',lat:-41.87},
	{city:'Hobart, Australia',lat:-42.88},
	{city:'Christchurch, New Zealand',lat:-43.53},
	{city:'Macetown, New Zealand',lat:-44.87},
	{city:'Comodoro Rivadavia, Argentina',lat:-45.86},
	{city:'Pico Truncado, Argentina',lat:-46.8},
	{city:'Puerto Deseado, Argentina',lat:-47.75},
	{city:'Gobernador Gregores, Argentina',lat:-48.77},
	{city:'El Calafate, Argentina',lat:-50.34},
	{city:'Puerto Natales, Chile',lat:-51.73},
	{city:'Punta Arenas, Chile',lat:-53.17},
	{city:'Río Grande, Argentina',lat:-53.78},
	{city:'Ushuaia, Argentina',lat:-54.8}
	
]