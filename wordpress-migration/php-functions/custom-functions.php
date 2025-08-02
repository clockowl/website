<?php
/**
 * Clock Owl Custom Functions for WordPress
 * Add these functions to your theme's functions.php file
 */

// Enqueue custom styles and scripts
function clock_owl_enqueue_assets() {
    // Enqueue Google Fonts
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    
    // Enqueue custom CSS
    wp_enqueue_style('clock-owl-styles', get_template_directory_uri() . '/assets/css/clock-owl.css', array(), '1.0.0');
    
    // Enqueue custom JavaScript
    wp_enqueue_script('clock-owl-scripts', get_template_directory_uri() . '/assets/js/clock-owl.js', array('jquery'), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'clock_owl_enqueue_assets');

// Add custom pickup scheduling fields to WooCommerce checkout
function add_pickup_scheduling_fields($checkout) {
    echo '<div id="pickup_scheduling_fields"><h3>' . __('Pickup Scheduling') . '</h3>';
    
    woocommerce_form_field('pickup_date', array(
        'type' => 'date',
        'class' => array('form-row-wide'),
        'label' => __('Pickup Date'),
        'required' => true,
        'custom_attributes' => array(
            'min' => date('Y-m-d')
        )
    ), $checkout->get_value('pickup_date'));
    
    woocommerce_form_field('pickup_time', array(
        'type' => 'select',
        'class' => array('form-row-wide'),
        'label' => __('Pickup Time'),
        'required' => true,
        'options' => array(
            '' => __('Select Time'),
            '09:00' => '09:00 AM',
            '10:00' => '10:00 AM',
            '11:00' => '11:00 AM',
            '12:00' => '12:00 PM',
            '13:00' => '01:00 PM',
            '14:00' => '02:00 PM',
            '15:00' => '03:00 PM',
            '16:00' => '04:00 PM',
            '17:00' => '05:00 PM',
            '18:00' => '06:00 PM',
            '19:00' => '07:00 PM',
            '20:00' => '08:00 PM'
        )
    ), $checkout->get_value('pickup_time'));
    
    echo '</div>';
}
add_action('woocommerce_checkout_after_customer_details', 'add_pickup_scheduling_fields');

// Validate pickup scheduling fields
function validate_pickup_scheduling_fields() {
    if (empty($_POST['pickup_date'])) {
        wc_add_notice(__('Please select a pickup date.'), 'error');
    }
    
    if (empty($_POST['pickup_time'])) {
        wc_add_notice(__('Please select a pickup time.'), 'error');
    }
    
    // Validate that pickup date is not in the past
    if (!empty($_POST['pickup_date']) && strtotime($_POST['pickup_date']) < strtotime('today')) {
        wc_add_notice(__('Pickup date cannot be in the past.'), 'error');
    }
}
add_action('woocommerce_checkout_process', 'validate_pickup_scheduling_fields');

// Save pickup scheduling fields to order meta
function save_pickup_scheduling_fields($order_id) {
    if (!empty($_POST['pickup_date'])) {
        update_post_meta($order_id, 'pickup_date', sanitize_text_field($_POST['pickup_date']));
    }
    
    if (!empty($_POST['pickup_time'])) {
        update_post_meta($order_id, 'pickup_time', sanitize_text_field($_POST['pickup_time']));
    }
}
add_action('woocommerce_checkout_update_order_meta', 'save_pickup_scheduling_fields');

// Display pickup scheduling in order details
function display_pickup_scheduling_in_order($order) {
    $pickup_date = get_post_meta($order->get_id(), 'pickup_date', true);
    $pickup_time = get_post_meta($order->get_id(), 'pickup_time', true);
    
    if ($pickup_date && $pickup_time) {
        echo '<h3>' . __('Pickup Information') . '</h3>';
        echo '<p><strong>' . __('Pickup Date:') . '</strong> ' . date('F j, Y', strtotime($pickup_date)) . '</p>';
        echo '<p><strong>' . __('Pickup Time:') . '</strong> ' . date('g:i A', strtotime($pickup_time)) . '</p>';
    }
}
add_action('woocommerce_order_details_after_order_table', 'display_pickup_scheduling_in_order');

// Generate unique order ID format
function generate_clock_owl_order_id($order_id) {
    $prefix = 'CO';
    $timestamp = substr(time(), -6);
    $random = strtoupper(substr(md5(uniqid()), 0, 4));
    return $prefix . $timestamp . $random;
}

// Custom admin dashboard for orders
function clock_owl_admin_dashboard() {
    add_menu_page(
        'Clock Owl Orders',
        'Clock Owl Orders',
        'manage_options',
        'clock-owl-orders',
        'clock_owl_orders_page',
        'dashicons-cart',
        30
    );
}
add_action('admin_menu', 'clock_owl_admin_dashboard');

function clock_owl_orders_page() {
    ?>
    <div class="wrap">
        <h1>Clock Owl Orders Dashboard</h1>
        
        <div class="clock-owl-stats">
            <?php
            $orders = wc_get_orders(array('limit' => -1));
            $paid_orders = 0;
            $pending_orders = 0;
            $total_revenue = 0;
            
            foreach ($orders as $order) {
                if ($order->get_status() === 'completed' || $order->get_status() === 'processing') {
                    $paid_orders++;
                    $total_revenue += $order->get_total();
                } else {
                    $pending_orders++;
                }
            }
            ?>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <h3>Total Orders</h3>
                    <p class="stat-number"><?php echo count($orders); ?></p>
                </div>
                <div class="stat-card">
                    <h3>Paid Orders</h3>
                    <p class="stat-number paid"><?php echo $paid_orders; ?></p>
                </div>
                <div class="stat-card">
                    <h3>Pending Orders</h3>
                    <p class="stat-number pending"><?php echo $pending_orders; ?></p>
                </div>
                <div class="stat-card">
                    <h3>Total Revenue</h3>
                    <p class="stat-number">₹<?php echo number_format($total_revenue, 2); ?></p>
                </div>
            </div>
        </div>
        
        <div class="orders-list">
            <h2>Recent Orders</h2>
            <table class="wp-list-table widefat fixed striped">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Pickup Date/Time</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Payment</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    $recent_orders = wc_get_orders(array('limit' => 20, 'orderby' => 'date', 'order' => 'DESC'));
                    foreach ($recent_orders as $order) :
                        $pickup_date = get_post_meta($order->get_id(), 'pickup_date', true);
                        $pickup_time = get_post_meta($order->get_id(), 'pickup_time', true);
                        $is_paid = in_array($order->get_status(), array('completed', 'processing'));
                    ?>
                    <tr>
                        <td><strong>#<?php echo $order->get_order_number(); ?></strong></td>
                        <td><?php echo $order->get_billing_first_name() . ' ' . $order->get_billing_last_name(); ?></td>
                        <td><?php echo $order->get_billing_phone(); ?></td>
                        <td>
                            <?php if ($pickup_date && $pickup_time) : ?>
                                <?php echo date('M j, Y', strtotime($pickup_date)) . ' at ' . date('g:i A', strtotime($pickup_time)); ?>
                            <?php else : ?>
                                Not scheduled
                            <?php endif; ?>
                        </td>
                        <td>₹<?php echo $order->get_total(); ?></td>
                        <td>
                            <span class="status-badge <?php echo $is_paid ? 'paid' : 'pending'; ?>">
                                <?php echo $is_paid ? 'PAID' : 'PENDING'; ?>
                            </span>
                        </td>
                        <td><?php echo $order->get_payment_method_title(); ?></td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </div>
    
    <style>
    .clock-owl-stats {
        margin: 20px 0;
    }
    
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .stat-card {
        background: white;
        padding: 20px;
        border: 1px solid #ddd;
        text-align: center;
    }
    
    .stat-number {
        font-size: 2em;
        font-weight: bold;
        margin: 10px 0;
        color: #000;
    }
    
    .stat-number.paid {
        color: #10b981;
    }
    
    .stat-number.pending {
        color: #ef4444;
    }
    
    .status-badge {
        padding: 4px 12px;
        border-radius: 4px;
        font-weight: 600;
        font-size: 12px;
        text-transform: uppercase;
    }
    
    .status-badge.paid {
        background: #10b981;
        color: white;
    }
    
    .status-badge.pending {
        background: #ef4444;
        color: white;
    }
    </style>
    <?php
}

// Send SMS notification (integrate with SMS service)
function send_order_sms($order_id) {
    $order = wc_get_order($order_id);
    $phone = $order->get_billing_phone();
    
    $message = "Your Clock Owl order #{$order->get_order_number()} has been confirmed. ";
    $pickup_date = get_post_meta($order_id, 'pickup_date', true);
    $pickup_time = get_post_meta($order_id, 'pickup_time', true);
    
    if ($pickup_date && $pickup_time) {
        $message .= "Pickup: " . date('M j, Y', strtotime($pickup_date)) . " at " . date('g:i A', strtotime($pickup_time)) . ". ";
    }
    
    $message .= "Total: ₹{$order->get_total()}. Thank you!";
    
    // Integrate with your SMS service provider here
    // Example: wp_remote_post to SMS API
    
    return true;
}

// Send email receipt
function send_order_email_receipt($order_id) {
    $order = wc_get_order($order_id);
    $email = $order->get_billing_email();
    
    $subject = "Clock Owl Order Confirmation - #{$order->get_order_number()}";
    
    $message = "Dear {$order->get_billing_first_name()},\n\n";
    $message .= "Thank you for your order at Clock Owl!\n\n";
    $message .= "Order Details:\n";
    $message .= "Order ID: #{$order->get_order_number()}\n";
    $message .= "Total: ₹{$order->get_total()}\n\n";
    
    $pickup_date = get_post_meta($order_id, 'pickup_date', true);
    $pickup_time = get_post_meta($order_id, 'pickup_time', true);
    
    if ($pickup_date && $pickup_time) {
        $message .= "Pickup Date: " . date('F j, Y', strtotime($pickup_date)) . "\n";
        $message .= "Pickup Time: " . date('g:i A', strtotime($pickup_time)) . "\n\n";
    }
    
    $message .= "Items:\n";
    foreach ($order->get_items() as $item) {
        $message .= "- {$item->get_name()} x {$item->get_quantity()}\n";
    }
    
    $message .= "\nPlease bring this order ID when picking up your order.\n\n";
    $message .= "Thank you for choosing Clock Owl!\n";
    $message .= "Sector 36D, Chandigarh";
    
    wp_mail($email, $subject, $message);
}

// Hook to send notifications when order is placed
function clock_owl_order_notifications($order_id) {
    send_order_sms($order_id);
    send_order_email_receipt($order_id);
}
add_action('woocommerce_thankyou', 'clock_owl_order_notifications');

// Add 2FA for admin access (basic implementation)
function clock_owl_admin_2fa() {
    if (is_admin() && current_user_can('administrator')) {
        $last_auth = get_user_meta(get_current_user_id(), 'clock_owl_last_auth', true);
        $twenty_four_hours = 24 * 60 * 60;
        
        if (!$last_auth || (time() - $last_auth) > $twenty_four_hours) {
            // Redirect to 2FA verification page
            if (!isset($_GET['page']) || $_GET['page'] !== 'clock-owl-2fa') {
                wp_redirect(admin_url('admin.php?page=clock-owl-2fa'));
                exit;
            }
        }
    }
}
add_action('admin_init', 'clock_owl_admin_2fa');

// 2FA verification page
function clock_owl_2fa_page() {
    add_submenu_page(
        null, // No parent menu
        '2FA Verification',
        '2FA Verification',
        'administrator',
        'clock-owl-2fa',
        'clock_owl_2fa_form'
    );
}
add_action('admin_menu', 'clock_owl_2fa_page');

function clock_owl_2fa_form() {
    if (isset($_POST['verify_password'])) {
        $password = $_POST['admin_password'];
        $user = wp_get_current_user();
        
        if (wp_check_password($password, $user->user_pass, $user->ID)) {
            update_user_meta($user->ID, 'clock_owl_last_auth', time());
            wp_redirect(admin_url());
            exit;
        } else {
            $error = 'Invalid password. Please try again.';
        }
    }
    
    ?>
    <div class="wrap">
        <h1>Clock Owl Admin Verification</h1>
        <p>Please enter your password to continue. This verification is required every 24 hours.</p>
        
        <?php if (isset($error)) : ?>
            <div class="notice notice-error">
                <p><?php echo $error; ?></p>
            </div>
        <?php endif; ?>
        
        <form method="post" action="">
            <table class="form-table">
                <tr>
                    <th scope="row">Password</th>
                    <td>
                        <input type="password" name="admin_password" required class="regular-text" />
                    </td>
                </tr>
            </table>
            
            <p class="submit">
                <input type="submit" name="verify_password" class="button-primary" value="Verify" />
            </p>
        </form>
    </div>
    <?php
}

// Custom product fields for Vedham
function add_vedham_product_fields() {
    global $woocommerce, $post;
    
    echo '<div class="product_custom_field">';
    
    // Ghee purity percentage
    woocommerce_wp_text_input(
        array(
            'id' => '_ghee_purity',
            'placeholder' => '100%',
            'label' => __('Ghee Purity %', 'woocommerce'),
            'desc_tip' => 'true'
        )
    );
    
    // Cow breed
    woocommerce_wp_text_input(
        array(
            'id' => '_cow_breed',
            'placeholder' => 'A2 Gir Cow',
            'label' => __('Cow Breed', 'woocommerce'),
            'desc_tip' => 'true'
        )
    );
    
    // Production method
    woocommerce_wp_text_input(
        array(
            'id' => '_production_method',
            'placeholder' => 'Traditional Bilona Method',
            'label' => __('Production Method', 'woocommerce'),
            'desc_tip' => 'true'
        )
    );
    
    echo '</div>';
}
add_action('woocommerce_product_options_general_product_data', 'add_vedham_product_fields');

// Save custom product fields
function save_vedham_product_fields($post_id) {
    $ghee_purity = $_POST['_ghee_purity'];
    if (!empty($ghee_purity)) {
        update_post_meta($post_id, '_ghee_purity', esc_attr($ghee_purity));
    }
    
    $cow_breed = $_POST['_cow_breed'];
    if (!empty($cow_breed)) {
        update_post_meta($post_id, '_cow_breed', esc_attr($cow_breed));
    }
    
    $production_method = $_POST['_production_method'];
    if (!empty($production_method)) {
        update_post_meta($post_id, '_production_method', esc_attr($production_method));
    }
}
add_action('woocommerce_process_product_meta', 'save_vedham_product_fields');

// Display custom fields on product page
function display_vedham_custom_fields() {
    global $post;
    
    $ghee_purity = get_post_meta($post->ID, '_ghee_purity', true);
    $cow_breed = get_post_meta($post->ID, '_cow_breed', true);
    $production_method = get_post_meta($post->ID, '_production_method', true);
    
    if ($ghee_purity || $cow_breed || $production_method) {
        echo '<div class="vedham-product-details">';
        
        if ($ghee_purity) {
            echo '<p><strong>Purity:</strong> ' . $ghee_purity . '</p>';
        }
        
        if ($cow_breed) {
            echo '<p><strong>Cow Breed:</strong> ' . $cow_breed . '</p>';
        }
        
        if ($production_method) {
            echo '<p><strong>Method:</strong> ' . $production_method . '</p>';
        }
        
        echo '</div>';
    }
}
add_action('woocommerce_single_product_summary', 'display_vedham_custom_fields', 25);

?>