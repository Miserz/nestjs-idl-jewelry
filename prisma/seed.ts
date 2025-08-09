import { PrismaClient, UserRole } from '@prisma/client'
import * as argon2 from 'argon2'

const prisma = new PrismaClient()

// Full data from your JSON files
const usersData = [
	{
		id: 'cmd2lbgvp0000iss8pp8tpsq5',
		created_at: '2025-07-14 04:15:19.843',
		updated_at: '2025-07-14 04:15:19.843',
		email: 'melnikovegor1212@gmail.com',
		password:
			'$argon2id$v=19$m=65536,t=3,p=4$vr7mxbJn0Ry7oSDSflbOdw$IHXdgnKg/yUU4cxeLX9UFWaKgwuarPwyg6LXZDJuFUw',
		name: 'Egor',
		role: 'ADMIN',
		picture: ''
	}
]
const categoriesData = [
	{
		id: 'cmdlrvay2000oisrwcsr50w01',
		name: 'Чокеры',
		image: '/uploads/products/1753629566622-0.webp'
	},
	{
		id: 'cmdlte2rp000risrw24qrkk2t',
		name: 'Колье',
		image: '/uploads/products/1753629566622-0.webp'
	},
	{
		id: 'cmdlte7js000sisrwtbmyor0k',
		name: 'Цепи',
		image: '/uploads/products/1753629566622-0.webp'
	},
	{
		id: 'cmdltebxy000tisrw4vj34c5c',
		name: 'Браслеты',
		image: '/uploads/products/1753629566622-0.webp'
	},
	{
		id: 'cmdltefod000uisrwemh5x28z',
		name: 'Кольца',
		image: '/uploads/products/1753629566622-0.webp'
	},
	{
		id: 'cmdltej8t000visrwtxjj2k9b',
		name: 'Каффы',
		image: '/uploads/products/1753629566622-0.webp'
	}
]
const materialsData = [
	{ id: 'cmdlrv494000nisrwb1hi6iz0', name: 'Родий' },
	{ id: 'cmdltgqzr000wisrwumt3sw7e', name: 'Позолота' },
	{ id: 'cmdlth2f6000xisrwflq3aj33', name: 'Жемчуг Майорка' },
	{ id: 'cmdlth6m9000yisrw9pv0bzwn', name: 'Гематит' },
	{ id: 'cmdlthfvd000zisrwzhm1klxd', name: 'Перламутр' },
	{ id: 'cmdlthnj80010isrw4s1unv98', name: 'Магнезит' },
	{ id: 'cmdlthu4c0011isrws6rneqt7', name: 'Хрусталь' },
	{ id: 'cmdlti30s0012isrwuyuxerlq', name: 'Циркон' },
	{ id: 'cmdlti7to0013isrw6yueam2o', name: 'Керамика' }
]
const productsData = [
	{
		id: 'cmdltrlpk001bisrwnlv387pl',
		name: 'Чокер из керамики с объемным сердцем',
		description:
			'Чокер из белой керамики с подвесками в трендовых оттенках:\n• сливочный💛\n• нежно-розовый🩷\n\nПокрытие фурнитуры - родий\nРазмер - 35 см + 5 см (удлинитель)',
		price: 1900,
		discount: 0,
		images: [
			'/uploads/products/1753629566622-0.webp',
			'/uploads/products/1753629566622-1.webp'
		],
		categoryId: 'cmdlrvay2000oisrwcsr50w01',
		stock: 1
	},
	{
		id: 'cmdlu07oy001disrw4udlceku',
		name: 'Чокер микс хрусталя, перламутра и жемчуга Майорка',
		description:
			'Микс хрустальных бусин, перламутра и жемчуга Майорка\n\nПокрытие фурнитуры - родий.\nРазмер - 35 см + 5 см (удлинитель).',
		price: 1800,
		discount: 0,
		images: [
			'/uploads/products/1753629967991-0.webp',
			'/uploads/products/1753629967991-1.webp'
		],
		categoryId: 'cmdlrvay2000oisrwcsr50w01',
		stock: 2
	},
	{
		id: 'cmdlupwkt001fisrwtatpy8h4',
		name: 'Чокер из светлого перламутра со звездочками',
		description:
			'Микс перламутра\n\nПокрытие фурнитуры - родий.\nРазмер - 35 см + 5 см (удлинитель).',
		price: 1500,
		discount: 0,
		images: [
			'/uploads/products/1753631166631-0.webp',
			'/uploads/products/1753631166631-1.webp'
		],
		categoryId: 'cmdlrvay2000oisrwcsr50w01',
		stock: 0
	},
	{
		id: 'cmdluxzry001hisrwtg77kiit',
		name: 'Чокер из хрусталя с керамическим сердцем',
		description:
			'Чокер из хрустальных бусин с керамическим сердцем.\nЦвет керамической вставки можно выбрать - розовый/белый.\n\nПокрытие фурнитуры - родий.\nРазмер - 35 см + 5 см (удлинитель).',
		price: 1200,
		discount: 0,
		images: ['/uploads/products/1753631544033-0.webp'],
		categoryId: 'cmdlrvay2000oisrwcsr50w01',
		stock: 2
	},
	{
		id: 'cmdlwh5v5001jisrwp4kj6gyw',
		name: 'Чокер из гематита с подвесками',
		description:
			'Чокер из гематита + 7 подвесок.\n\nПокрытие фурнитуры и подвесок - родий.\nРазмер - 35 см + 5 см (удлинитель)',
		price: 2200,
		discount: 30,
		images: [
			'/uploads/products/1753634117001-0.webp',
			'/uploads/products/1753634117001-1.webp',
			'/uploads/products/1753634117001-2.webp'
		],
		categoryId: 'cmdlrvay2000oisrwcsr50w01',
		stock: 0
	},
	{
		id: 'cmdlwm950001lisrwoaqa9ejn',
		name: 'Колье из цепей с подвеской «Объемное сердце»',
		description: 'Покрытие цепи, подвески и фурнитуры - родий',
		price: 1800,
		discount: 0,
		images: [
			'/uploads/products/1753634355798-0.webp',
			'/uploads/products/1753634355798-1.webp'
		],
		categoryId: 'cmdlte7js000sisrwtbmyor0k',
		stock: 1
	},
	{
		id: 'cmdlxd7ef001nisrwdt8rlajg',
		name: 'Цепь-галстук - родий',
		description: 'Покрытие цепи, подвески и фурнитуры - родий',
		price: 1300,
		discount: 0,
		images: [
			'/uploads/products/1753635612007-0.webp',
			'/uploads/products/1753635612007-1.webp'
		],
		categoryId: 'cmdlte7js000sisrwtbmyor0k',
		stock: 1
	},
	{
		id: 'cmdlxu6nr001pisrwt1jseuyt',
		name: ' Цепь-галстук - позолота',
		description: 'Покрытие цепи и фурнитуры - позолота\n',
		price: 1300,
		discount: 10,
		images: [
			'/uploads/products/1753636405126-0.webp',
			'/uploads/products/1753636405126-1.webp'
		],
		categoryId: 'cmdlte7js000sisrwtbmyor0k',
		stock: 4
	},
	{
		id: 'cmdlyqtxq001risrwehjnu9ze',
		name: 'Крупная цепь с подвеской «Молния»',
		description:
			'Подвеска из перламутра\n\nПокрытие цепи, подвески и фурнитуры - родий\nДлина - 45 см',
		price: 1500,
		discount: 0,
		images: [
			'/uploads/products/1753637928728-0.webp',
			'/uploads/products/1753637928728-1.webp'
		],
		categoryId: 'cmdlte7js000sisrwtbmyor0k',
		stock: 1
	},
	{
		id: 'cmdlysfsc001tisrw1ami8duy',
		name: 'Браслет с подвеской «Перламутровый клевер»',
		description: 'Крупная цепь, подвеска и замок-тогл в покрытии родий',
		price: 1400,
		discount: 0,
		images: [
			'/uploads/products/1753638003699-0.webp',
			'/uploads/products/1753638003699-1.webp'
		],
		categoryId: 'cmdltebxy000tisrw4vj34c5c',
		stock: 0
	},
	{
		id: 'cmdlzgidq001visrwcsra5aqw',
		name: 'Браслет с подвесками золотистый',
		description:
			'Бижутерный сплав БЕЗ покрытия позолота\nДлина - индивидуальная под заказ',
		price: 700,
		discount: 0,
		images: [
			'/uploads/products/1753639126371-0.webp',
			'/uploads/products/1753639126371-1.webp',
			'/uploads/products/1753639126371-2.webp'
		],
		categoryId: 'cmdltebxy000tisrw4vj34c5c',
		stock: 1
	},
	{
		id: 'cmdlzmsv6001xisrwc6ccv8xg',
		name: 'Браслет из цепей с жемчугом Майорка',
		description: 'Жемчуг Майорка\nПокрытие цепей и фурнитуры - родий',
		price: 1400,
		discount: 0,
		images: [
			'/uploads/products/1753639420319-0.webp',
			'/uploads/products/1753639420319-1.webp'
		],
		categoryId: 'cmdltebxy000tisrw4vj34c5c',
		stock: 0
	},
	{
		id: 'cmdlzquib001zisrw6d7q2dqy',
		name: 'Браслет из цепи со стеклянными бусинами',
		description:
			'Стеклянные бусины «Сердце», хрустальные бусины\nПокрытие цепей и фурнитуры - родий',
		price: 1400,
		discount: 0,
		images: [
			'/uploads/products/1753639608739-0.webp',
			'/uploads/products/1753639608739-1.webp'
		],
		categoryId: 'cmdltebxy000tisrw4vj34c5c',
		stock: 2
	},
	{
		id: 'cmdlzum3p0021isrwn4uy68h9',
		name: 'Колье со съемными отрезками 10в1',
		description:
			'1 украшение = 10+ вариантов стилизации\nЭто колье, которое состоит из базовой цепи и 3-х съемных отрезков:\n• нить магнезита;\n• нить из гематита;\n• цепь с подвесками.\n\nКак носить?\n• сразу все элементы в одном колье;\n• также можно переплести отрезки;\n• в колье надеваем 1-2 отрезка, а остальное - в браслет.\n\n+ 1 дополнительный замок-кольцо в комплекте, чтобы одновременно надеть и колье, и браслет.\n\nПокрытие цепей, подвесок и фурнитуры - родий.',
		price: 3900,
		discount: 0,
		images: [
			'/uploads/products/1753639784765-0.webp',
			'/uploads/products/1753639784765-1.webp',
			'/uploads/products/1753639784765-2.webp',
			'/uploads/products/1753639784765-3.webp',
			'/uploads/products/1753639784765-4.webp'
		],
		categoryId: 'cmdlte2rp000risrw24qrkk2t',
		stock: 1
	},
	{
		id: 'cmdlzxop30023isrw4ng391dj',
		name: 'Колье с жемчугом и цепями в позолоте',
		description:
			'Жемчуг Майорка\nПокрытие цепей, подвески и фурнитуры - позолота\nДлина 40 см',
		price: 1800,
		discount: 0,
		images: [
			'/uploads/products/1753639927716-0.webp',
			'/uploads/products/1753639927717-1.webp',
			'/uploads/products/1753639927717-2.webp'
		],
		categoryId: 'cmdlte2rp000risrw24qrkk2t',
		stock: 0
	},
	{
		id: 'cmdm00doh0025isrwf7m8bdd5',
		name: 'Колье из гематита и кахолонга',
		description:
			'Бусины темного гематита и кахолонга\nПокрытие цепи и фурнитуры - родий\nДлина - 40 см + 5 см (удлинитель)',
		price: 2000,
		discount: 0,
		images: [
			'/uploads/products/1753640053829-0.webp',
			'/uploads/products/1753640053829-1.webp',
			'/uploads/products/1753640053829-2.webp'
		],
		categoryId: 'cmdlte2rp000risrw24qrkk2t',
		stock: 1
	}
]
const relationsData = [
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlu07oy001disrw4udlceku' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlupwkt001fisrwtatpy8h4' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdluxzry001hisrwtg77kiit' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlwh5v5001jisrwp4kj6gyw' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlwm950001lisrwoaqa9ejn' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlxd7ef001nisrwdt8rlajg' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlyqtxq001risrwehjnu9ze' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlysfsc001tisrw1ami8duy' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlzmsv6001xisrwc6ccv8xg' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlzquib001zisrw6d7q2dqy' },
	{ A: 'cmdlrv494000nisrwb1hi6iz0', B: 'cmdlzum3p0021isrwn4uy68h9' },
	{ A: 'cmdltgqzr000wisrwumt3sw7e', B: 'cmdlxu6nr001pisrwt1jseuyt' },
	{ A: 'cmdltgqzr000wisrwumt3sw7e', B: 'cmdlzgidq001visrwcsra5aqw' },
	{ A: 'cmdltgqzr000wisrwumt3sw7e', B: 'cmdlzxop30023isrw4ng391dj' },
	{ A: 'cmdlth2f6000xisrwflq3aj33', B: 'cmdlu07oy001disrw4udlceku' },
	{ A: 'cmdlth2f6000xisrwflq3aj33', B: 'cmdlzmsv6001xisrwc6ccv8xg' },
	{ A: 'cmdlth2f6000xisrwflq3aj33', B: 'cmdlzxop30023isrw4ng391dj' },
	{ A: 'cmdlth6m9000yisrw9pv0bzwn', B: 'cmdlwh5v5001jisrwp4kj6gyw' },
	{ A: 'cmdlth6m9000yisrw9pv0bzwn', B: 'cmdlzum3p0021isrwn4uy68h9' },
	{ A: 'cmdlth6m9000yisrw9pv0bzwn', B: 'cmdm00doh0025isrwf7m8bdd5' },
	{ A: 'cmdlthfvd000zisrwzhm1klxd', B: 'cmdlu07oy001disrw4udlceku' },
	{ A: 'cmdlthfvd000zisrwzhm1klxd', B: 'cmdlupwkt001fisrwtatpy8h4' },
	{ A: 'cmdlthfvd000zisrwzhm1klxd', B: 'cmdlyqtxq001risrwehjnu9ze' },
	{ A: 'cmdlthnj80010isrw4s1unv98', B: 'cmdlzum3p0021isrwn4uy68h9' },
	{ A: 'cmdlthu4c0011isrws6rneqt7', B: 'cmdlu07oy001disrw4udlceku' },
	{ A: 'cmdlthu4c0011isrws6rneqt7', B: 'cmdluxzry001hisrwtg77kiit' },
	{ A: 'cmdlthu4c0011isrws6rneqt7', B: 'cmdlzquib001zisrw6d7q2dqy' },
	{ A: 'cmdlti7to0013isrw6yueam2o', B: 'cmdltrlpk001bisrwnlv387pl' },
	{ A: 'cmdlti7to0013isrw6yueam2o', B: 'cmdluxzry001hisrwtg77kiit' }
]

async function up() {
	// Create users
	for (const user of usersData) {
		await prisma.user.upsert({
			where: { email: user.email },
			update: {},
			create: {
				id: user.id,
				email: user.email,
				name: user.name,
				password: user.password.startsWith('$argon2')
					? user.password
					: await argon2.hash(user.password),
				picture: user.picture,
				role: user.role === 'ADMIN' ? UserRole.ADMIN : UserRole.USER
			}
		})
	}

	// Create categories
	await prisma.category.createMany({
		data: categoriesData.map(c => ({ ...c, image: c.image || '' })),
		skipDuplicates: true
	})

	// Create materials
	await prisma.material.createMany({
		data: materialsData,
		skipDuplicates: true
	})

	// Create products
	await prisma.product.createMany({
		data: productsData.map(p => ({ ...p, userId: null })),
		skipDuplicates: true
	})

	// Create relations
	for (const relation of relationsData) {
		try {
			await prisma.product.update({
				where: { id: relation.B },
				data: {
					materials: {
						connect: { id: relation.A }
					}
				}
			})
		} catch (e) {
			console.error(
				`Could not connect material ${relation.A} to product ${relation.B}`,
				e
			)
		}
	}
}

async function down() {
	await prisma.$executeRaw`TRUNCATE TABLE "order_item" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "order" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "_MaterialToProduct" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "product" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "material" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "category" RESTART IDENTITY CASCADE`
	await prisma.$executeRaw`TRUNCATE TABLE "user" RESTART IDENTITY CASCADE`
}

async function main() {
	console.log('Start seeding ...')
	await down()
	await up()
	console.log('Seeding finished.')
}

main()
	.catch(e => {
		console.error(e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
