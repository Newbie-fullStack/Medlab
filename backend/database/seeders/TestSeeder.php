<?php

namespace Database\Seeders;

use App\Models\Test;
use App\Models\TestCategory;
use App\Models\TestReferenceRange;
use Illuminate\Database\Seeder;

class TestSeeder extends Seeder
{
    public function run(): void
    {
        $biochem = TestCategory::where('code', 'BIOCHEM')->first();
        $hemato = TestCategory::where('code', 'HEMATO')->first();
        $immuno = TestCategory::where('code', 'IMMUNO')->first();

        // Biochemistry Tests
        $glucose = Test::firstOrCreate(
            ['code' => 'GLU'],
            [
                'category_id' => $biochem?->id,
                'name_fr' => 'Glycémie à jeun',
                'name_ar' => 'سكر الدم على الريق',
                'name_en' => 'Fasting Blood Glucose',
                'description_fr' => 'Mesure du taux de glucose dans le sang',
                'description_ar' => 'قياس مستوى الجلوكوز في الدم',
                'preparation_fr' => 'À jeun depuis 8-12 heures',
                'preparation_ar' => 'صيام من 8-12 ساعة',
                'price' => 50.00,
                'turnaround_hours' => 4,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube fluoré',
                'requires_fasting' => true,
                'is_active' => true,
                'is_urgent_available' => true,
                'urgent_price' => 75.00,
                'urgent_turnaround_hours' => 2,
            ]
        );

        if ($glucose) {
            TestReferenceRange::firstOrCreate(
                ['test_id' => $glucose->id, 'gender' => 'both', 'age_min' => 0, 'age_max' => 150],
                [
                    'min_value' => '0.70',
                    'max_value' => '1.10',
                    'unit' => 'g/L',
                    'critical_low' => '0.50',
                    'critical_high' => '2.50',
                    'interpretation_fr' => 'Valeur normale',
                    'interpretation_ar' => 'قيمة طبيعية',
                ]
            );
        }

        $creatinine = Test::firstOrCreate(
            ['code' => 'CREA'],
            [
                'category_id' => $biochem?->id,
                'name_fr' => 'Créatinine',
                'name_ar' => 'الكرياتينين',
                'name_en' => 'Creatinine',
                'description_fr' => 'Évaluation de la fonction rénale',
                'description_ar' => 'تقييم وظائف الكلى',
                'price' => 40.00,
                'turnaround_hours' => 4,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube sec',
                'requires_fasting' => false,
                'is_active' => true,
                'is_urgent_available' => true,
                'urgent_price' => 60.00,
                'urgent_turnaround_hours' => 2,
            ]
        );

        if ($creatinine) {
            TestReferenceRange::firstOrCreate(
                ['test_id' => $creatinine->id, 'gender' => 'male', 'age_min' => 18, 'age_max' => 150],
                [
                    'min_value' => '7',
                    'max_value' => '13',
                    'unit' => 'mg/L',
                    'critical_high' => '30',
                ]
            );

            TestReferenceRange::firstOrCreate(
                ['test_id' => $creatinine->id, 'gender' => 'female', 'age_min' => 18, 'age_max' => 150],
                [
                    'min_value' => '6',
                    'max_value' => '11',
                    'unit' => 'mg/L',
                    'critical_high' => '30',
                ]
            );
        }

        $cholesterol = Test::firstOrCreate(
            ['code' => 'CHOL'],
            [
                'category_id' => $biochem?->id,
                'name_fr' => 'Cholestérol total',
                'name_ar' => 'الكوليسترول الكلي',
                'name_en' => 'Total Cholesterol',
                'description_fr' => 'Dosage du cholestérol total',
                'description_ar' => 'قياس الكوليسترول الكلي',
                'preparation_fr' => 'À jeun depuis 12 heures',
                'preparation_ar' => 'صيام 12 ساعة',
                'price' => 45.00,
                'turnaround_hours' => 4,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube sec',
                'requires_fasting' => true,
                'is_active' => true,
            ]
        );

        if ($cholesterol) {
            TestReferenceRange::firstOrCreate(
                ['test_id' => $cholesterol->id, 'gender' => 'both', 'age_min' => 0, 'age_max' => 150],
                [
                    'min_value' => '1.50',
                    'max_value' => '2.00',
                    'unit' => 'g/L',
                    'critical_high' => '3.00',
                ]
            );
        }

        // Hematology Tests
        $nfs = Test::firstOrCreate(
            ['code' => 'NFS'],
            [
                'category_id' => $hemato?->id,
                'name_fr' => 'Numération Formule Sanguine (NFS)',
                'name_ar' => 'تعداد الدم الكامل',
                'name_en' => 'Complete Blood Count (CBC)',
                'description_fr' => 'Analyse complète des cellules sanguines',
                'description_ar' => 'تحليل شامل لخلايا الدم',
                'price' => 80.00,
                'turnaround_hours' => 3,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube EDTA',
                'requires_fasting' => false,
                'is_active' => true,
                'is_urgent_available' => true,
                'urgent_price' => 120.00,
                'urgent_turnaround_hours' => 1,
            ]
        );

        $vs = Test::firstOrCreate(
            ['code' => 'VS'],
            [
                'category_id' => $hemato?->id,
                'name_fr' => 'Vitesse de Sédimentation (VS)',
                'name_ar' => 'سرعة الترسيب',
                'name_en' => 'Erythrocyte Sedimentation Rate (ESR)',
                'description_fr' => 'Mesure de l\'inflammation',
                'description_ar' => 'قياس الالتهاب',
                'price' => 30.00,
                'turnaround_hours' => 2,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube citrate',
                'requires_fasting' => false,
                'is_active' => true,
            ]
        );

        // Immunology Tests
        $crp = Test::firstOrCreate(
            ['code' => 'CRP'],
            [
                'category_id' => $immuno?->id,
                'name_fr' => 'Protéine C-Réactive (CRP)',
                'name_ar' => 'البروتين التفاعلي C',
                'name_en' => 'C-Reactive Protein',
                'description_fr' => 'Marqueur d\'inflammation',
                'description_ar' => 'علامة الالتهاب',
                'price' => 60.00,
                'turnaround_hours' => 4,
                'sample_type' => 'Sang veineux',
                'sample_volume' => '5 mL',
                'container_type' => 'Tube sec',
                'requires_fasting' => false,
                'is_active' => true,
                'is_urgent_available' => true,
                'urgent_price' => 90.00,
                'urgent_turnaround_hours' => 2,
            ]
        );

        if ($crp) {
            TestReferenceRange::firstOrCreate(
                ['test_id' => $crp->id, 'gender' => 'both', 'age_min' => 0, 'age_max' => 150],
                [
                    'min_value' => '0',
                    'max_value' => '5',
                    'unit' => 'mg/L',
                    'critical_high' => '100',
                ]
            );
        }
    }
}
