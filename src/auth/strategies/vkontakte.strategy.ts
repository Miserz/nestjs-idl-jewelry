import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { Strategy } from 'passport-vkontakte'

@Injectable()
export class VkontakteStrategy extends PassportStrategy(Strategy, 'vkontakte') {
	constructor(private configService: ConfigService) {
		const clientID = configService.get<string>('VKONTAKTE_CLIENT_ID')
		const clientSecret = configService.get<string>('VKONTAKTE_CLIENT_SECRET')
		const serverUrl = configService.get<string>('SERVER_URL')

		if (!clientID || !clientSecret || !serverUrl) {
			throw new Error('Missing VKontakte OAuth configuration')
		}

		super({
			clientID,
			clientSecret,
			callbackURL: serverUrl + '/auth/vkontakte/callback'
			// profileFields: ['id', 'displayName', 'photos', 'email'],
		})
	}

	async validate(
		accessToken: string,
		refreshToken: string,
		params: any,
		profile: any,
		done: Function
	) {
		const user = {
			name: profile.displayName,
			email: params.email || null,
			picture: profile.photos?.[0]?.value || null
		}
		done(null, user)
	}
}
