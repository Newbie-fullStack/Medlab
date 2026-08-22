<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\Auth\AuthController;
use App\Http\Controllers\Api\V1\Auth\GoogleController;
use App\Http\Controllers\Api\V1\Auth\OtpController;
use App\Http\Controllers\Api\V1\Patient\AppointmentController;
use App\Http\Controllers\Api\V1\Patient\ResultController;
use App\Http\Controllers\Api\V1\Patient\ProfileController;
use App\Http\Controllers\Api\V1\Patient\InvoiceController;
use App\Http\Controllers\Api\V1\Doctor\DashboardController as DoctorDashboardController;
use App\Http\Controllers\Api\V1\Doctor\PatientController as DoctorPatientController;
use App\Http\Controllers\Api\V1\Doctor\PrescriptionController;
use App\Http\Controllers\Api\V1\Doctor\ResultController as DoctorResultController;
use App\Http\Controllers\Api\V1\Doctor\MessageController;
use App\Http\Controllers\Api\V1\Lab\ReceptionController;
use App\Http\Controllers\Api\V1\Lab\SampleController;
use App\Http\Controllers\Api\V1\Lab\ResultController as LabResultController;
use App\Http\Controllers\Api\V1\Lab\ValidationController;
use App\Http\Controllers\Api\V1\Lab\RouteController;
use App\Http\Controllers\Api\V1\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\V1\Admin\RolesController;
use App\Http\Controllers\Api\V1\Admin\AppointmentsController as AdminAppointmentsController;
use App\Http\Controllers\Api\V1\Admin\TestController as AdminTestController;
use App\Http\Controllers\Api\V1\Admin\TestCategoryController;
use App\Http\Controllers\Api\V1\Admin\TestPanelController;
use App\Http\Controllers\Api\V1\Admin\InvoicesController as AdminInvoicesController;
use App\Http\Controllers\Api\V1\Admin\AnalyticsController;
use App\Http\Controllers\Api\V1\Admin\AuditLogsController;
use App\Http\Controllers\Api\V1\Admin\SettingsController;
use App\Http\Controllers\Api\V1\AI\ResultInterpreterController;
use App\Http\Controllers\Api\V1\AI\TestRecommenderController;
use App\Http\Controllers\Api\V1\AI\ChatbotController;
use App\Http\Controllers\Api\V1\Quality\AuditLogController;
use App\Http\Controllers\Api\V1\Quality\NonConformityController;
use App\Http\Controllers\Api\V1\Quality\EquipmentController;
use App\Http\Controllers\Api\V1\Quality\QCController;
use App\Http\Controllers\Api\V1\Quality\DocumentController;
use App\Http\Controllers\Api\V1\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Api\V1\NotificationController;

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
        'version' => '1.0.0'
    ]);
});

// Test login endpoint
Route::post('/test-login', function (\Illuminate\Http\Request $request) {
    try {
        $user = \App\Models\User::where('email', $request->email)->first();
        if (!$user) {
            return response()->json(['error' => 'User not found', 'email' => $request->email], 404);
        }
        if (!\Illuminate\Support\Facades\Hash::check($request->password, $user->password)) {
            return response()->json(['error' => 'Invalid password'], 401);
        }
        return response()->json(['success' => true, 'user' => $user->only(['id', 'name', 'email'])]);
    } catch (\Exception $e) {
        return response()->json(['error' => $e->getMessage(), 'trace' => $e->getTraceAsString()], 500);
    }
});

Route::prefix('v1')->group(function () {
    
    // Public routes
    Route::prefix('auth')->group(function () {
        Route::post('register', [AuthController::class, 'register']);
        Route::post('login', [AuthController::class, 'login']);
        Route::post('google', [GoogleController::class, 'handleGoogleLogin']);
        Route::post('verify-email', [OtpController::class, 'verifyEmail']);
        Route::post('verify-phone', [OtpController::class, 'verifyPhone']);
        Route::post('resend-otp', [OtpController::class, 'resend']);
        Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
        Route::post('reset-password', [AuthController::class, 'resetPassword']);
    });

    // Public contact form
    Route::post('contact-messages', [AdminContactMessageController::class, 'store']);

    // Protected routes
    Route::middleware('auth:sanctum')->group(function () {
        
        // Auth
        Route::prefix('auth')->group(function () {
            Route::get('me', [AuthController::class, 'me']);
            Route::post('logout', [AuthController::class, 'logout']);
            Route::post('refresh', [AuthController::class, 'refresh']);
            Route::get('sessions', [AuthController::class, 'sessions']);
            Route::delete('sessions/{id}', [AuthController::class, 'revokeSession']);
            
            // 2FA
            Route::post('2fa/enable', [AuthController::class, 'enable2FA']);
            Route::post('2fa/verify', [AuthController::class, 'verify2FA']);
            Route::post('2fa/disable', [AuthController::class, 'disable2FA']);
        });

        // Notifications
        Route::get('notifications', [NotificationController::class, 'index']);
        Route::get('notifications/unread-count', [NotificationController::class, 'unreadCount']);
        Route::post('notifications/{id}/read', [NotificationController::class, 'markAsRead']);
        Route::post('notifications/mark-all-read', [NotificationController::class, 'markAllAsRead']);
        Route::delete('notifications/{id}', [NotificationController::class, 'destroy']);

        // Patient routes
        Route::prefix('patient')->middleware('role:patient')->group(function () {
            // Profile
            Route::get('profile', [ProfileController::class, 'show']);
            Route::put('profile', [ProfileController::class, 'update']);
            Route::post('insurance-card', [ProfileController::class, 'uploadInsuranceCard']);
            
            // Family members
            Route::get('family-members', [ProfileController::class, 'familyMembers']);
            Route::post('family-members', [ProfileController::class, 'addFamilyMember']);
            Route::put('family-members/{id}', [ProfileController::class, 'updateFamilyMember']);
            Route::delete('family-members/{id}', [ProfileController::class, 'deleteFamilyMember']);
            
            // Appointments
            Route::get('appointments', [AppointmentController::class, 'index']);
            Route::post('appointments', [AppointmentController::class, 'store']);
            Route::get('appointments/{id}', [AppointmentController::class, 'show']);
            Route::put('appointments/{id}', [AppointmentController::class, 'update']);
            Route::post('appointments/{id}/cancel', [AppointmentController::class, 'cancel']);
            Route::get('available-slots', [AppointmentController::class, 'availableSlots']);
            
            // Results
            Route::get('results', [ResultController::class, 'index']);
            Route::get('results/{id}', [ResultController::class, 'show']);
            Route::get('results/{id}/pdf', [ResultController::class, 'downloadPdf']);
            Route::post('results/{id}/share', [ResultController::class, 'generateShareLink']);
            Route::get('results/{id}/trends', [ResultController::class, 'trends']);
            
            // Invoices
            Route::get('invoices', [InvoiceController::class, 'index']);
            Route::get('invoices/{id}', [InvoiceController::class, 'show']);
            Route::get('invoices/{id}/pdf', [InvoiceController::class, 'downloadPdf']);
            Route::post('payments', [InvoiceController::class, 'processPayment']);
            
            // Notifications
            Route::get('notifications', [ProfileController::class, 'notifications']);
            Route::put('notifications/{id}/read', [ProfileController::class, 'markNotificationAsRead']);
            Route::put('notifications/read-all', [ProfileController::class, 'markAllNotificationsAsRead']);
        });

        // Doctor routes
        Route::prefix('doctor')->middleware('role:doctor')->group(function () {
            // Dashboard & patients
            Route::get('dashboard', [DoctorDashboardController::class, 'index']);
            Route::get('patients', [DoctorPatientController::class, 'index']);
            Route::get('patients/{id}', [DoctorPatientController::class, 'show']);
            
            // Prescriptions
            Route::get('prescriptions', [PrescriptionController::class, 'index']);
            Route::post('prescriptions', [PrescriptionController::class, 'store']);
            Route::get('prescriptions/{id}', [PrescriptionController::class, 'show']);
            
            // Results access
            Route::get('results/{patientId}', [DoctorResultController::class, 'patientResults']);
            
            // Messaging
            Route::get('messages', [MessageController::class, 'index']);
            Route::post('messages', [MessageController::class, 'store']);
        });

        // Lab staff routes
        Route::prefix('lab')->middleware('role:technician,biologist,receptionist,nurse')->group(function () {
            // Receptionist
            Route::get('appointments',                  [ReceptionController::class, 'index'])->middleware('role:receptionist,admin,super_admin');
            Route::post('appointments/{id}/confirm',    [ReceptionController::class, 'confirm'])->middleware('role:receptionist,admin,super_admin');
            Route::post('appointments/{id}/cancel-lab', [ReceptionController::class, 'cancelByLab'])->middleware('role:receptionist,admin,super_admin');
            Route::post('check-in', [ReceptionController::class, 'checkIn'])->middleware('role:receptionist');
            Route::post('walk-in', [ReceptionController::class, 'walkIn'])->middleware('role:receptionist');
            Route::post('labels/print', [ReceptionController::class, 'printLabels'])->middleware('role:receptionist');
            
            // Samples
            Route::get('samples', [SampleController::class, 'index']);
            Route::post('samples/receive', [SampleController::class, 'receive'])->middleware('role:technician,receptionist');
            Route::put('samples/{id}/status', [SampleController::class, 'updateStatus'])->middleware('role:technician');
            Route::post('samples/{id}/reject', [SampleController::class, 'reject'])->middleware('role:technician');
            
            // Results
            Route::post('results', [LabResultController::class, 'store'])->middleware('role:technician');
            Route::post('import/analyzer', [LabResultController::class, 'importAnalyzer'])->middleware('role:technician');
            
            // Validation
            Route::get('validation/queue', [ValidationController::class, 'queue'])->middleware('role:biologist');
            Route::put('validation/results/{id}/validate', [ValidationController::class, 'validate'])->middleware('role:biologist');
            Route::post('validation/results/{id}/comment', [ValidationController::class, 'addComment'])->middleware('role:biologist');
            Route::post('validation/results/{id}/sign', [ValidationController::class, 'sign'])->middleware('role:biologist');
            
            // Home collection
            Route::get('routes', [RouteController::class, 'index']);
            Route::get('routes/today', [RouteController::class, 'todayRoutes'])->middleware('role:nurse');
            Route::put('collections/{id}/complete', [RouteController::class, 'completeCollection'])->middleware('role:nurse');
            Route::post('collections/{id}/checkin', [RouteController::class, 'gpsCheckIn'])->middleware('role:nurse');
        });

        // Admin routes
        Route::prefix('admin')->middleware('role:admin,super_admin')->group(function () {
            // Users
            Route::apiResource('users', AdminUserController::class);
            Route::post('users/{id}/roles', [AdminUserController::class, 'assignRoles']);
            
            // Roles & Permissions
            Route::apiResource('roles', RolesController::class);
            Route::get('permissions', [RolesController::class, 'permissions']);
            
            // Appointments
            Route::get('appointments', [AdminAppointmentsController::class, 'index']);
            Route::post('appointments/{id}/confirm', [AdminAppointmentsController::class, 'confirm']);
            Route::post('appointments/{id}/cancel', [AdminAppointmentsController::class, 'cancel']);
            
            // Tests
            Route::apiResource('tests', AdminTestController::class);
            Route::apiResource('test-categories', TestCategoryController::class);
            Route::apiResource('test-panels', TestPanelController::class);
            
            // Invoices
            Route::get('invoices', [AdminInvoicesController::class, 'index']);
            Route::get('invoices/{id}/pdf', [AdminInvoicesController::class, 'pdf']);
            
            // Analytics
            Route::get('analytics/kpis', [AnalyticsController::class, 'kpis']);
            Route::get('analytics/volume', [AnalyticsController::class, 'volume']);
            Route::get('analytics/revenue', [AnalyticsController::class, 'revenue']);
            Route::get('analytics/tat', [AnalyticsController::class, 'turnaroundTime']);
            Route::get('analytics/demographics', [AnalyticsController::class, 'demographics']);
            
            // Audit Logs
            Route::get('audit-logs', [AuditLogsController::class, 'index']);
            
            // Settings
            Route::get('settings', [SettingsController::class, 'index']);
            Route::put('settings', [SettingsController::class, 'update']);

            // Contact Messages
            Route::apiResource('contact-messages', AdminContactMessageController::class)->only(['index', 'show', 'update', 'destroy']);
            Route::get('contact-messages-stats', [AdminContactMessageController::class, 'stats']);
        });

        // AI routes
        Route::prefix('ai')->group(function () {
            Route::post('interpret-result', [ResultInterpreterController::class, 'interpret']);
            Route::post('suggest-tests', [TestRecommenderController::class, 'suggest']);
            Route::post('chat', [ChatbotController::class, 'chat']);
        });

        // Quality routes
        Route::prefix('quality')->middleware('role:admin,super_admin,biologist')->group(function () {
            Route::get('audit-logs', [AuditLogController::class, 'index']);
            Route::apiResource('ncr', NonConformityController::class);
            Route::apiResource('equipment', EquipmentController::class);
            Route::post('qc-entries', [QCController::class, 'store']);
            Route::get('qc-charts', [QCController::class, 'charts']);
            Route::apiResource('documents', DocumentController::class);
            Route::post('documents/{id}/acknowledge', [DocumentController::class, 'acknowledge']);
        });
    });

    // Public result sharing
    Route::get('shared-results/{token}', [ResultController::class, 'viewShared']);
});
