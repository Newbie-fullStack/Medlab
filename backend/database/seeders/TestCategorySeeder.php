<?php

namespace Database\Seeders;

use App\Models\TestCategory;
use Illuminate\Database\Seeder;

class TestCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'code' => 'BIOCHEM',
                'name_fr' => 'Biochimie',
                'name_ar' => 'الكيمياء الحيوية',
                'name_en' => 'Biochemistry',
                'description_fr' => 'Analyses biochimiques sanguines',
                'description_ar' => 'التحاليل الكيميائية الحيوية للدم',
                'icon' => 'flask',
                'order' => 1,
                'is_active' => true,
            ],
            [
                'code' => 'HEMATO',
                'name_fr' => 'Hématologie',
                'name_ar' => 'أمراض الدم',
                'name_en' => 'Hematology',
                'description_fr' => 'Analyses sanguines et formule sanguine',
                'description_ar' => 'تحاليل الدم وتعداد الدم',
                'icon' => 'droplet',
                'order' => 2,
                'is_active' => true,
            ],
            [
                'code' => 'IMMUNO',
                'name_fr' => 'Immunologie',
                'name_ar' => 'علم المناعة',
                'name_en' => 'Immunology',
                'description_fr' => 'Tests immunologiques et sérologiques',
                'description_ar' => 'الاختبارات المناعية والمصلية',
                'icon' => 'shield',
                'order' => 3,
                'is_active' => true,
            ],
            [
                'code' => 'MICRO',
                'name_fr' => 'Microbiologie',
                'name_ar' => 'علم الأحياء الدقيقة',
                'name_en' => 'Microbiology',
                'description_fr' => 'Analyses bactériologiques et cultures',
                'description_ar' => 'التحاليل البكتيرية والزراعات',
                'icon' => 'microscope',
                'order' => 4,
                'is_active' => true,
            ],
            [
                'code' => 'HORMONE',
                'name_fr' => 'Hormonologie',
                'name_ar' => 'علم الهرمونات',
                'name_en' => 'Endocrinology',
                'description_fr' => 'Dosages hormonaux',
                'description_ar' => 'قياس الهرمونات',
                'icon' => 'activity',
                'order' => 5,
                'is_active' => true,
            ],
            [
                'code' => 'URINE',
                'name_fr' => 'Analyses urinaires',
                'name_ar' => 'تحاليل البول',
                'name_en' => 'Urinalysis',
                'description_fr' => 'Examens d\'urine',
                'description_ar' => 'فحوصات البول',
                'icon' => 'beaker',
                'order' => 6,
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            TestCategory::firstOrCreate(
                ['code' => $category['code']],
                $category
            );
        }
    }
}
