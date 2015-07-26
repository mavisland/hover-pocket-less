/*!
 * Hover Pocket's Gruntfile
 * https://github.com/mavisland/hover-pocket
 * Copyright 2015 Tanju Yıldız
 * Licensed under MIT (https://github.com/mavisland/hover-pocket/blob/master/LICENSE)
 */

module.exports = function(grunt) {
	'use strict';

	// Project configuration.
	grunt.initConfig({

		// Metadata.
		pkg: grunt.file.readJSON('package.json'),
		banner: '/*!\n' +
				' * Hover Pocket v<%= pkg.version %> (<%= pkg.homepage %>)\n' +
				' * Copyright <%= grunt.template.today("yyyy") %> <%= pkg.author %>\n' +
				' * Licensed under the <%= pkg.license %> license\n' +
				' */\n',

		// Task configuration.

		/**
		 * Compile LESS stylesheets to CSS
		 */
		less: {
			dev: {
				options: {
					paths: [ "src" ],
					sourceMap: true,
					sourceMapURL: 'screen.css.map',
					sourceMapFilename: 'css/screen.css.map'
				},
				files: {
					'css/screen.css': 'src/screen.less'
				}
			},
			dist: {
				options: {
					paths: [ "less" ],
					cleancss: true,
					sourceMap: true,
					sourceMapURL: 'hover-pocket.css.map',
					sourceMapFilename: 'dist/hover-pocket.css.map'
				},
				files: {
					'dist/hover-pocket.css': 'less/hover-pocket.less'
				}
			}
		},

		/**
		 * Configure CSSMin to minify CSS files
		 */
		cssmin: {
			options: {
				banner: '<%= banner %>'
			},
			dev: {
				options: {
					compatibility: 'ie8',
					keepSpecialComments: '1',
					sourceMap: true,
					advanced: false
				},
				files: {
					'css/screen.min.css': ['css/screen.css']
				}
			},
			dist: {
				options: {
					compatibility: 'ie8',
					keepSpecialComments: '1',
					sourceMap: true,
					advanced: false
				},
				files: {
					'dist/hover-pocket.min.css': ['dist/hover-pocket.css']
				}
			}
		},

		/**
		 * Copy files to dist folder
		 */
		copy: {
			fonts: {
				expand: true,
				flatten: true,
				src: './bower_components/components-font-awesome/fonts/*',
				dest: 'fonts/',
				filter: 'isFile'
			}
		},

		/**
		 * Configure watch to auto update
		 */
		watch: {
			build: {
				files: [
					'Gruntfile.js',
					'src/**/*.less',
					'less/**/*.less',
					'css/**/*.css',
					'dist/**/*.css'
				],
				tasks: [ 'less', 'cssmin', 'copy:fonts' ],
				options: {
					atBegin: true
				}
			}
		}
	});

	// CSS distribution task.
	grunt.loadNpmTasks('grunt-contrib-less');
	grunt.loadNpmTasks('grunt-contrib-cssmin');
	grunt.loadNpmTasks('grunt-contrib-copy');
	grunt.loadNpmTasks('grunt-contrib-watch');

	// Default task.
	grunt.registerTask('default', ['watch']);
};