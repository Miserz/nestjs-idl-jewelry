import { Injectable, Logger } from '@nestjs/common'
import { path } from 'app-root-path'
import { ensureDir, remove, writeFile } from 'fs-extra'
import { FileDto } from './dto/file.dto'
import { FileResponse } from './file.interface'

@Injectable()
export class FileService {
	private readonly logger = new Logger(FileService.name)

	async saveFiles(files: Express.Multer.File[], folder: string = 'products') {
		const uploadedFolder = `${path}/uploads/${folder}`

		await ensureDir(uploadedFolder)

		const response: FileResponse[] = await Promise.all(
			files.map(async (file, index) => {
				const timestamp = Date.now()
				const ext = file.originalname.split('.').pop()
				const fileName = `${timestamp}-${index}.${ext}`
				const fullPath = `${uploadedFolder}/${fileName}`

				try {
					await writeFile(fullPath, file.buffer)
					this.logger.log(`Saved file: ${fullPath}`)
				} catch (error) {
					this.logger.warn(`Failed to save file ${fullPath}: ${error.message}`)
				}

				return {
					url: `/uploads/${folder}/${fileName}`,
					name: fileName
				}
			})
		)

		return response
	}

	async deleteFiles(dto: FileDto): Promise<void> {
		await Promise.all(
			dto.paths.map(async relativePath => {
				const rel = relativePath.replace(/^\//, '')
				const fullPath = `${path}/${rel}`
				try {
					await remove(fullPath)
					this.logger.log(`Delete file: ${fullPath}`)
				} catch (error) {
					this.logger.warn(
						`Failed to delete file ${fullPath}: ${error.message}`
					)
				}
			})
		)
	}
}
