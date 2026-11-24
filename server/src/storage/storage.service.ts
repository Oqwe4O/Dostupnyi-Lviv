import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

const BUCKET = 'photos';

const EXTENSIONS: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
};

@Injectable()
export class StorageService {
    private readonly supabase = createClient(process.env.SUPABASE_URL ?? '', process.env.SUPABASE_SECRET_KEY ?? '');

    async uploadPhoto(file: Express.Multer.File) {
        const path = `${randomUUID()}.${EXTENSIONS[file.mimetype] ?? 'jpg'}`;

        const { error } = await this.supabase.storage.from(BUCKET).upload(path, file.buffer, {
            contentType: file.mimetype,
        });

        if (error) {
            throw new InternalServerErrorException('Не вдалося завантажити фото');
        }

        return this.supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    }

    async removePhoto(photoUrl: string) {
        const path = photoUrl.split(`/${BUCKET}/`)[1];

        if (path) {
            await this.supabase.storage.from(BUCKET).remove([path]);
        }
    }
}
