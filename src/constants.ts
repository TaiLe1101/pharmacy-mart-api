// Add these constants at the top of the file after imports
export const SECONDS_IN_MINUTE = 60;
export const MINUTES_IN_HOUR = 60;
export const HOURS_IN_DAY = 24;
export const DAYS_IN_WEEK = 7;
export const MILLISECONDS = 1000;

export const REFRESH_TOKEN_EXPIRY =
    DAYS_IN_WEEK *
    HOURS_IN_DAY *
    MINUTES_IN_HOUR *
    SECONDS_IN_MINUTE *
    MILLISECONDS;

export const DEFAULT_SYSTEM_CONFIG = {
    maintenanceMode: false,
    logo: '',
    name: 'Nhà của Yến sào',
    version: '1.0.0',
    linkWebsite: 'https://www.nhacuayensao.com',
    linkSupport: '',
    supportEmail: 'contact@nhacuayensao.com',
    minWithdraw: 0,
    maxWithdraw: 500000000,
    customFields: JSON.stringify({
        bonusF0: 0,
        bonusF1: 0,
        bonusF2: 0,
    }),
};

export const COOKIE_KEY = {
    REFRESH_TOKEN: 'refresh_token',
    ACCESS_TOKEN: 'access_token',
};

export const PERMISSIONS_KEY = {
    banner: {
        view_banners: {
            name: 'view_banners',
            desc: 'Xem danh sách banner',
            groupName: 'banner',
        },
        create_banner: {
            name: 'create_banner',
            desc: 'Tạo banner',
            groupName: 'banner',
        },
        view_detail_banner: {
            name: 'view_detail_banner',
            desc: 'Xem chi tiết banner',
            groupName: 'banner',
        },
        edit_banner: {
            name: 'edit_banner',
            desc: 'Chỉnh sửa banner',
            groupName: 'banner',
        },
        delete_banner: {
            name: 'delete_banner',
            desc: 'Xóa banner',
            groupName: 'banner',
        },
    },

    category: {
        view_categories: {
            name: 'view_categories',
            desc: 'Xem danh sách danh mục',
            groupName: 'category',
        },
        view_detail_category: {
            name: 'view_detail_category',
            desc: 'Xem chi tiết danh mục',
            groupName: 'category',
        },
        create_category: {
            name: 'create_category',
            desc: 'Tạo danh mục',
            groupName: 'category',
        },
        edit_category: {
            name: 'edit_category',
            desc: 'Chỉnh sửa danh mục',
            groupName: 'category',
        },
        delete_category: {
            name: 'delete_category',
            desc: 'Xóa danh mục',
            groupName: 'category',
        },
    },

    product: {
        view_products: {
            name: 'view_products',
            desc: 'Xem danh sách sản phẩm',
            groupName: 'product',
        },
        view_detail_product: {
            name: 'view_detail_product',
            desc: 'Xem chi tiết sản phẩm',
            groupName: 'product',
        },
        create_product: {
            name: 'create_product',
            desc: 'Tạo sản phẩm',
            groupName: 'product',
        },
        edit_product: {
            name: 'edit_product',
            desc: 'Chỉnh sửa sản phẩm',
            groupName: 'product',
        },
        delete_product: {
            name: 'delete_product',
            desc: 'Xóa sản phẩm',
            groupName: 'product',
        },
    },

    article_category: {
        view_article_categories: {
            name: 'view_article_categories',
            desc: 'Xem danh sách danh mục bài viết',
            groupName: 'article_category',
        },
        view_detail_article_category: {
            name: 'view_detail_article_category',
            desc: 'Xem chi tiết danh mục bài viết',
            groupName: 'article_category',
        },
        create_article_category: {
            name: 'create_article_category',
            desc: 'Tạo danh mục bài viết',
            groupName: 'article_category',
        },
        edit_article_category: {
            name: 'edit_article_category',
            desc: 'Chỉnh sửa danh mục bài viết',
            groupName: 'article_category',
        },
        delete_article_category: {
            name: 'delete_article_category',
            desc: 'Xóa danh mục bài viết',
            groupName: 'article_category',
        },
    },

    article: {
        view_articles: {
            name: 'view_articles',
            desc: 'Xem danh sách bài viết',
            groupName: 'article',
        },
        view_detail_article: {
            name: 'view_detail_article',
            desc: 'Xem chi tiết bài viết',
            groupName: 'article',
        },
        create_article: {
            name: 'create_article',
            desc: 'Tạo bài viết',
            groupName: 'article',
        },
        edit_article: {
            name: 'edit_article',
            desc: 'Chỉnh sửa bài viết',
            groupName: 'article',
        },
        delete_article: {
            name: 'delete_article',
            desc: 'Xóa bài viết',
            groupName: 'article',
        },
    },

    affiliate: {
        view_affiliates: {
            name: 'view_affiliates',
            desc: 'Xem danh sách affiliates',
            groupName: 'affiliate',
        },
        view_detail_affiliate: {
            name: 'view_detail_affiliate',
            desc: 'Xem chi tiết affiliate',
            groupName: 'affiliate',
        },
        create_affiliate: {
            name: 'create_affiliate',
            desc: 'Tạo affiliate',
            groupName: 'affiliate',
        },
        edit_affiliate: {
            name: 'edit_affiliate',
            desc: 'Chỉnh sửa affiliate',
            groupName: 'affiliate',
        },
        delete_affiliate: {
            name: 'delete_affiliate',
            desc: 'Xóa affiliate',
            groupName: 'affiliate',
        },
    },

    system_config: {
        view_system_configs: {
            name: 'view_system_configs',
            desc: 'Xem danh sách cấu hình hệ thống',
            groupName: 'system_config',
        },
        create_system_config: {
            name: 'create_system_config',
            desc: 'Tạo cấu hình hệ thống',
            groupName: 'system_config',
        },
    },

    permission: {
        view_permissions: {
            name: 'view_permissions',
            desc: 'Xem danh sách quyền',
            groupName: 'permission',
        },
        create_permissions: {
            name: 'create_permissions',
            desc: 'Tạo quyền',
            groupName: 'permission',
        },
        refresh_permissions: {
            name: 'refresh_permissions',
            desc: 'Làm mới quyền',
            groupName: 'permission',
        },
    },

    role: {
        view_roles: {
            name: 'view_roles',
            desc: 'Xem danh sách vai trò',
            groupName: 'role',
        },
        view_detail_role: {
            name: 'view_detail_role',
            desc: 'Xem chi tiết vai trò',
            groupName: 'role',
        },
        create_role_permission: {
            name: 'create_role_permission',
            desc: 'Tạo quyền cho vai trò',
            groupName: 'role',
        },
        update_role_permission: {
            name: 'update_role_permission',
            desc: 'Cập nhật quyền cho vai trò',
            groupName: 'role',
        },
    },

    product_variant: {
        view_product_variants: {
            name: 'view_product_variants',
            desc: 'Xem danh sách biến thể sản phẩm',
            groupName: 'product_variant',
        },
        create_product_variant: {
            name: 'create_product_variant',
            desc: 'Tạo biến thể sản phẩm',
            groupName: 'product_variant',
        },
        update_product_variant: {
            name: 'update_product_variant',
            desc: 'Cập nhật biến thể sản phẩm',
            groupName: 'product_variant',
        },
        view_detail_product_variant: {
            name: 'view_detail_product_variant',
            desc: 'Xem chi tiết biến thể sản phẩm',
            groupName: 'product_variant',
        },
        delete_product_variant: {
            name: 'delete_product_variant',
            desc: 'Xóa biến thể sản phẩm',
            groupName: 'product_variant',
        },
    },

    system_user: {
        view_system_users: {
            name: 'view_system_users',
            desc: 'Xem danh sách người dùng hệ thống',
            groupName: 'system_user',
        },
        create_system_user: {
            name: 'create_system_user',
            desc: 'Tạo người dùng hệ thống',
            groupName: 'system_user',
        },
        update_system_user: {
            name: 'update_system_user',
            desc: 'Cập nhật người dùng hệ thống',
            groupName: 'system_user',
        },
        view_detail_system_user: {
            name: 'view_detail_system_user',
            desc: 'Xem chi tiết người dùng hệ thống',
            groupName: 'system_user',
        },
        delete_system_user: {
            name: 'delete_system_user',
            desc: 'Xóa người dùng hệ thống',
            groupName: 'system_user',
        },
    },
};
